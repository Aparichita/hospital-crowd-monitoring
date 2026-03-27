const hospitals = require("../data/hospitals");

const DUMMY_DISTANCE_KM = 10;

function parseHospitalId(id) {
  return Number(id);
}

function findHospitalById(id) {
  return hospitals.find((hospital) => hospital.id === parseHospitalId(id));
}

function calculateDepartmentWaitTime(department) {
  if (department.doctors === 0) {
    return Infinity;
  }
  return (department.queueLength * department.avgTime) / department.doctors;
}

function getCrowdLevelFromQueue(queueLength) {
  if (queueLength <= 5) return "Low";
  if (queueLength <= 15) return "Medium";
  return "High";
}

exports.getAllHospitals = (req, res) => {
  return res.status(200).json({
    message: "Hospitals fetched successfully",
    data: hospitals
  });
};

exports.getHospitalDepartments = (req, res) => {
  const hospital = findHospitalById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }

  return res.status(200).json({
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    departments: hospital.departments
  });
};

exports.getHospitalWaitTime = (req, res) => {
  const hospital = findHospitalById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }

  // Aggregate per-department wait time into a hospital-level average.
  const waitTimeByDepartment = hospital.departments.map((department) => ({
    department: department.name,
    waitTimeMinutes: calculateDepartmentWaitTime(department)
  }));

  if (waitTimeByDepartment.some((item) => !Number.isFinite(item.waitTimeMinutes))) {
    return res.status(400).json({
      error: "Division by zero: one or more departments have zero doctors"
    });
  }

  const totalWaitTime = waitTimeByDepartment.reduce(
    (sum, item) => sum + item.waitTimeMinutes,
    0
  );
  const averageWaitTime = totalWaitTime / waitTimeByDepartment.length;

  return res.status(200).json({
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    averageWaitTimeMinutes: Number(averageWaitTime.toFixed(2)),
    waitTimeByDepartment
  });
};

exports.getHospitalCrowdLevel = (req, res) => {
  const hospital = findHospitalById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }

  const crowdByDepartment = hospital.departments.map((department) => ({
    department: department.name,
    queueLength: department.queueLength,
    crowdLevel: getCrowdLevelFromQueue(department.queueLength)
  }));

  return res.status(200).json({
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    crowdByDepartment
  });
};

exports.getHospitalHistory = (req, res) => {
  const hospital = findHospitalById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }

  return res.status(200).json({
    hospitalId: hospital.id,
    hospitalName: hospital.name,
    history: hospital.history || []
  });
};

exports.updateHospitalDepartment = (req, res) => {
  const hospital = findHospitalById(req.params.id);
  if (!hospital) {
    return res.status(404).json({ error: "Hospital not found" });
  }

  const { departmentName, queueLength, doctors, avgTime } = req.body;
  if (!departmentName) {
    return res.status(400).json({ error: "departmentName is required" });
  }

  const department = hospital.departments.find(
    (item) => item.name.toLowerCase() === String(departmentName).toLowerCase()
  );

  if (!department) {
    return res.status(404).json({ error: "Department not found in hospital" });
  }

  if (queueLength !== undefined) department.queueLength = Number(queueLength);
  if (doctors !== undefined) department.doctors = Number(doctors);
  if (avgTime !== undefined) department.avgTime = Number(avgTime);

  // Keep a simple in-memory audit trail for historical transparency.
  if (!hospital.history) {
    hospital.history = [];
  }
  hospital.history.push({
    timestamp: new Date().toISOString(),
    departmentName: department.name,
    queueLength: department.queueLength,
    doctors: department.doctors,
    avgTime: department.avgTime
  });

  return res.status(200).json({
    message: "Department updated successfully",
    hospitalId: hospital.id,
    department
  });
};

exports.recommendHospital = (req, res) => {
  const scoredHospitals = hospitals
    .map((hospital) => {
      const waitTimes = hospital.departments.map(calculateDepartmentWaitTime);
      if (waitTimes.some((time) => !Number.isFinite(time))) {
        return null;
      }

      const averageWaitTime =
        waitTimes.reduce((sum, time) => sum + time, 0) / waitTimes.length;
      const score = averageWaitTime + DUMMY_DISTANCE_KM;

      return {
        hospitalId: hospital.id,
        hospitalName: hospital.name,
        averageWaitTimeMinutes: Number(averageWaitTime.toFixed(2)),
        distanceKm: DUMMY_DISTANCE_KM,
        score: Number(score.toFixed(2))
      };
    })
    .filter(Boolean);

  if (scoredHospitals.length === 0) {
    return res.status(400).json({
      error: "Cannot recommend hospital because doctors are unavailable"
    });
  }

  const bestHospital = scoredHospitals.reduce((best, current) =>
    current.score < best.score ? current : best
  );

  return res.status(200).json({
    message: "Recommended hospital based on lowest waitTime + distance score",
    recommendedHospital: bestHospital,
    allScores: scoredHospitals
  });
};
