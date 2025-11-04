import { PrismaClient, Status } from "@prisma/client";

const prisma = new PrismaClient();

export const fillAttendence = async (req, res) => {
  const { userID, status } = req.body;
  try {
    const now = new Date();
    const dateString = now.toISOString().split("T")[0];
    const timeString = now.toTimeString().split(" ")[0];

    const checkIn = await prisma.presensi.create({
      data: {
        user: {
          connect: {
            id: Number(userID),
          },
        },
        date: new Date(dateString),
        time: new Date(`1970-01-01T${timeString}`),
        status: status,
      },
      include: {
        user: {
          select: {
            name: true,
            username: true,
          },
        },
      },
    });

    if (!checkIn) {
      return res.status(404).json({
        Message: "Error While Check In!",
        Information: [],
      });
    }
    const output = {
      id: checkIn.id,
      username: checkIn.user.username,
      name: checkIn.user.name,
      status: checkIn.status,
      date: checkIn.date.toISOString().split("T")[0],
      time: checkIn.time.toTimeString().split(" ")[0],
    };

    res.status(200).json({
      Message: "Check In Succesfully!!",
      Information: output,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      Message: "Error ->",
      Information: error.message,
    });
  }
};

export const attendanceHistory = async (req, res) => {
  const userID = Number(req.params.userID);
  try {
    const checkHistory = await prisma.presensi.findMany({
      where: {
        userID: userID,
      },
      orderBy: {
        date: "desc",
      },
      select: {
        user: true,
        userID: true,
        date: true,
        time: true,
        status: true,
      },
    });
    if (!checkHistory || checkHistory.length === 0) {
      return res.status(404).json({
        Message: "Error while checking history!?",
        Information: "No Data or No History",
      });
    }
    const output = checkHistory.map((item) => ({
      attendance_id: item.id,
      name: item.user.name,
      username: item.user.name,
      role: item.user.role,
      date: item.date.toISOString().split("T")[0],
      time: item.time.toTimeString().split(" ")[0],
      status: item.status,
    }));
    res.status(200).json({
      Message: "Attendance history found!",
      Information: output,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      Message: "Error ->",
      Information: error.message,
    });
  }
};

export const attendenceSumarry = async (req, res) => {
  const userID = Number(req.params.userID);
  try {
    const rekap = {
      Hadir: 0,
      Izin: 0,
      Sakit: 0,
      Alpha: 0,
    };

    const sumarryStatus = await prisma.presensi.groupBy({
      by: ["status"],
      where: {
        userID: userID,
      },
      _count: {
        status: true,
      },
    });
    sumarryStatus.forEach((item) => {
      rekap[item.status] = item._count.status;
    });

    const findMonth = await prisma.presensi.findMany({
      select: {
        date: true,
      },
    });

    const monthYear = findMonth.map((item) => {
      const DT = new Date(item.date);
      const month = DT.toLocaleString("default", { month: "long" });
      const year = DT.getFullYear();
      return `${month} - ${year}`;
    });

    const result = [...new Set(monthYear)];
    const finalresult = {
      Data: {
        User_ID: userID,
        Month: result,
        Attendance_Summary: rekap,
      },
    };
    res.status(200).json({
      Message: "Showing Attendance Sumarry",
      Information: finalresult,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      Message: "Error ->",
      Information: error.message,
    });
  }
};

export const deepAnalysis = async (req, res) => {
  const { star_date, end_date, group_by } = req.body;
  try {
    const totalStatus = await prisma.presensi.aggregate({
      _count: true,
      where: {
        date: {
          gte: new Date(star_date),
          lte: new Date(end_date),
        },
        user: {
          role: group_by,
        },
      },
    });
    const totalPerStatus = await prisma.presensi.groupBy({
      by: ["status"],
      _count: { status: true },
      where: {
        date: {
          gte: new Date(star_date),
          lte: new Date(end_date),
        },
        user: {
          role: group_by,
        },
      },
    });
    const totalUsers = await prisma.presensi.aggregate({
      _count: true,
      where: {
        date: {
          gte: new Date(star_date),
          lte: new Date(end_date),
        },
        user: {
          role: group_by,
        },
      },
    });

    const precentage = totalPerStatus.map((item) => {
      const percen = ((item._count.status / totalStatus._count) * 100).toFixed(
        2
      );
      return {
        Status: item.status,
        Precentage: percen,
      };
    });
    const ttlPerStat = totalPerStatus.map((item) => ({
      [item.status]: item._count.status,
    }));

    const result = {
      analysis_period: {
        star_date: new Date(star_date),
        end_date: new Date(end_date),
      },
      grouped_analysis: {
        group: group_by,
        total_users: totalUsers._count,
        attendance_rate: precentage,
        total_attendance: ttlPerStat,
      },
    };

    res.status(200).json({
      Message: `This is the result of a time period analysis ${new Date(
        star_date
      )} - ${new Date(star_date)}`,
      Information: result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      Message: "Error ->",
      Information: error.message,
    });
  }
};
