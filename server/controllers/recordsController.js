const Record = require("../models/Record");

const buildAnalytics = (records) => {
  if (!records.length) {
    return {
      totalSubjects: 0,
      averageMarks: 0,
      latestPerformance: 0,
      performanceStatus: "Stable",
      semesterPerformance: [],
      subjectPerformance: [],
      weakSubjects: [],
      suggestion: "No records yet. Start by adding your first subject performance."
    };
  }

  const uniqueSubjects = new Set(records.map((r) => r.subject));
  const totalMarks = records.reduce((sum, r) => sum + r.marks, 0);
  const averageMarks = Number((totalMarks / records.length).toFixed(2));

  const sortedByDate = [...records].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const latestPerformance = sortedByDate[sortedByDate.length - 1]?.marks || 0;

  const splitIndex = Math.floor(sortedByDate.length / 2);
  const firstHalf = sortedByDate.slice(0, splitIndex || 1);
  const secondHalf = sortedByDate.slice(splitIndex || 1);
  const avg = (arr) => (arr.length ? arr.reduce((s, i) => s + i.marks, 0) / arr.length : 0);
  const trendDelta = avg(secondHalf.length ? secondHalf : firstHalf) - avg(firstHalf);
  const performanceStatus = trendDelta > 2 ? "Improving" : trendDelta < -2 ? "Declining" : "Stable";

  const semesterMap = {};
  const subjectMap = {};

  for (const rec of records) {
    const semKey = String(rec.semester);
    if (!semesterMap[semKey]) semesterMap[semKey] = { total: 0, count: 0 };
    semesterMap[semKey].total += rec.marks;
    semesterMap[semKey].count += 1;

    const subj = rec.subject;
    if (!subjectMap[subj]) subjectMap[subj] = { total: 0, count: 0 };
    subjectMap[subj].total += rec.marks;
    subjectMap[subj].count += 1;
  }

  const semesterPerformance = Object.entries(semesterMap)
    .map(([semester, val]) => ({
      semester: Number(semester),
      averageMarks: Number((val.total / val.count).toFixed(2))
    }))
    .sort((a, b) => a.semester - b.semester);

  const subjectPerformance = Object.entries(subjectMap).map(([subject, val]) => ({
    subject,
    averageMarks: Number((val.total / val.count).toFixed(2))
  }));

  const weakSubjects = subjectPerformance.filter((s) => s.averageMarks < 60).map((s) => s.subject);
  const suggestion = weakSubjects.length
    ? `Focus more on weak subjects: ${weakSubjects.join(", ")}.`
    : "Great consistency. Keep practicing to sustain your performance.";

  return {
    totalSubjects: uniqueSubjects.size,
    averageMarks,
    latestPerformance,
    performanceStatus,
    semesterPerformance,
    subjectPerformance,
    weakSubjects,
    suggestion
  };
};

const getRecords = async (req, res, next) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
    const records = await Record.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(records);
  } catch (error) {
    next(error);
  }
};

const createRecord = async (req, res, next) => {
  try {
    const payload = { ...req.body, userId: req.user._id };
    const created = await Record.create(payload);
    return res.status(201).json(created);
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    if (req.user.role !== "admin" && String(record.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const updated = await Record.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    if (req.user.role !== "admin" && String(record.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    await record.deleteOne();
    return res.status(200).json({ message: "Record deleted" });
  } catch (error) {
    next(error);
  }
};

const getAnalytics = async (req, res, next) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
    const records = await Record.find(filter).sort({ createdAt: 1 });
    const analytics = buildAnalytics(records);
    return res.status(200).json(analytics);
  } catch (error) {
    next(error);
  }
};

module.exports = { getRecords, createRecord, updateRecord, deleteRecord, getAnalytics };
