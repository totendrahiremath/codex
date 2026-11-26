const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [20, "Username cannot exceed 20 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    avatar: {
      type: String,
      default: "👨‍💻",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // ===== GAMIFICATION =====
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    streak: {
      type: Number,
      default: 0,
      min: 0,
    },
    longestStreak: {
      type: Number,
      default: 0,
    },
    lastActiveDate: {
      type: Date,
      default: null,
    },

    // ===== STATS =====
    totalLessonsCompleted: {
      type: Number,
      default: 0,
    },
    totalCoursesCompleted: {
      type: Number,
      default: 0,
    },
    totalCorrectAnswers: {
      type: Number,
      default: 0,
    },
    totalAnswers: {
      type: Number,
      default: 0,
    },

    // ===== BADGES =====
    earnedBadges: [
      {
        badgeId: String,
        earnedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // ===== DAILY GOALS =====
    dailyGoal: {
      type: String,
      enum: ["casual", "regular", "serious", "intense"],
      default: "regular",
    },
    dailyXP: {
      type: Number,
      default: 0,
    },
    dailyLessons: {
      type: Number,
      default: 0,
    },
    dailyGoalDate: {
      type: Date,
      default: null,
    },

    // ===== ACCOUNT =====
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  {
    timestamps: true,
  }
);

// ===== HASH PASSWORD BEFORE SAVE =====
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ===== COMPARE PASSWORD =====
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// ===== CALCULATE LEVEL FROM XP =====
UserSchema.methods.calculateLevel = function () {
  this.level = Math.floor(this.xp / 100) + 1;
};

// ===== UPDATE STREAK =====
UserSchema.methods.updateStreak = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!this.lastActiveDate) {
    this.streak = 1;
  } else {
    const lastActive = new Date(this.lastActiveDate);
    lastActive.setHours(0, 0, 0, 0);

    const diffDays = Math.floor(
      (today - lastActive) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) {
      // Same day - no change
    } else if (diffDays === 1) {
      // Consecutive day
      this.streak += 1;
    } else {
      // Streak broken
      this.streak = 1;
    }
  }

  this.lastActiveDate = today;
  if (this.streak > this.longestStreak) {
    this.longestStreak = this.streak;
  }
};

// ===== RESET DAILY GOALS =====
UserSchema.methods.resetDailyIfNeeded = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!this.dailyGoalDate) {
    this.dailyXP = 0;
    this.dailyLessons = 0;
    this.dailyGoalDate = today;
    return;
  }

  const lastGoalDate = new Date(this.dailyGoalDate);
  lastGoalDate.setHours(0, 0, 0, 0);

  if (today > lastGoalDate) {
    this.dailyXP = 0;
    this.dailyLessons = 0;
    this.dailyGoalDate = today;
  }
};

// ===== GET PUBLIC PROFILE =====
UserSchema.methods.getPublicProfile = function () {
  return {
    id: this._id,
    username: this.username,
    email: this.email,
    avatar: this.avatar,
    xp: this.xp,
    level: this.level,
    streak: this.streak,
    longestStreak: this.longestStreak,
    totalLessonsCompleted: this.totalLessonsCompleted,
    totalCoursesCompleted: this.totalCoursesCompleted,
    dailyGoal: this.dailyGoal,
    dailyXP: this.dailyXP,
    dailyLessons: this.dailyLessons,
    earnedBadges: this.earnedBadges,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model("User", UserSchema);