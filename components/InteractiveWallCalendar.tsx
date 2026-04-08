"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sun, Moon } from "lucide-react";

const holidays: Record<string, string> = {
  "2026-01-26": "Republic Day",
  "2026-08-15": "Independence Day",
  "2026-10-02": "Gandhi Jayanti",
  "2026-11-12": "Diwali",
};

const endOfMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0);

const generateDays = (date: Date) => {
  const end = endOfMonth(date);
  const days = [];

  for (let i = 1; i <= end.getDate(); i++) {
    days.push(new Date(date.getFullYear(), date.getMonth(), i));
  }

  return days;
};

const formatKey = (date: Date) =>
  date.toISOString().split("T")[0];

const isSameDay = (d1: Date | null, d2: Date | null) =>
  d1 && d2 && d1.toDateString() === d2.toDateString();

const isBetween = (
  day: Date,
  start: Date | null,
  end: Date | null
) => {
  if (!start || !end) return false;
  return day > start && day < end;
};

export default function InteractiveWallCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState("#2563eb");
  const [isDragging, setIsDragging] = useState(false);

  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("calendar-data") || "null"
    );

    if (saved) {
      if (saved.startDate)
        setStartDate(new Date(saved.startDate));

      if (saved.endDate)
        setEndDate(new Date(saved.endDate));

      if (saved.notes)
        setNotes(saved.notes);

      if (saved.darkMode)
        setDarkMode(saved.darkMode);

      if (saved.themeColor)
        setThemeColor(saved.themeColor);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "calendar-data",
      JSON.stringify({
        startDate,
        endDate,
        notes,
        darkMode,
        themeColor,
      })
    );
  }, [startDate, endDate, notes, darkMode, themeColor]);

  const handleMouseDown = (day: Date) => {
    setIsDragging(true);
    setStartDate(day);
    setEndDate(null);
  };

  const handleMouseEnter = (day: Date) => {
    if (isDragging && startDate) {
      if (day >= startDate)
        setEndDate(day);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!selectedDay) return;

    let newDate = new Date(selectedDay);

    if (e.key === "ArrowRight")
      newDate.setDate(newDate.getDate() + 1);

    if (e.key === "ArrowLeft")
      newDate.setDate(newDate.getDate() - 1);

    if (e.key === "ArrowUp")
      newDate.setDate(newDate.getDate() - 7);

    if (e.key === "ArrowDown")
      newDate.setDate(newDate.getDate() + 7);

    setSelectedDay(newDate);
  };

  const extractColor = (img: HTMLImageElement) => {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const data = ctx.getImageData(0, 0, 1, 1).data;

      const color =
        `rgb(${data[0]}, ${data[1]}, ${data[2]})`;

      setThemeColor(color);
    } catch {
      setThemeColor("#2563eb");
    }
  };

  const prevMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1
      )
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
      )
    );
  };

  const days = generateDays(currentDate);

  const monthName =
    currentDate.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

  const addNote = (
    day: Date,
    text: string
  ) => {
    if (!text.trim()) return;

    const key = formatKey(day);

    setNotes((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), text],
    }));
  };

  return (
    <div
      className={`min-h-screen p-6 font-medium tracking-wide transition-all duration-300"
      style={{ fontFamily: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif' }} ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <motion.div
        initial={{ rotateY: 90 }}
        animate={{ rotateY: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div
          className={`rounded-2xl shadow-xl overflow-hidden border ${
            darkMode
              ? "bg-slate-800 border-slate-700"
              : "bg-white border-slate-200"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3">

            <div className="relative h-72 md:h-full border-r border-slate-200 dark:border-slate-700">
              <img
                crossOrigin="anonymous"
                src="https://picsum.photos/800/600"
                alt="calendar"
                className="w-full h-full object-cover"
                onLoad={(e) =>
                  extractColor(e.target as HTMLImageElement)
                }
              />

              <button
                onClick={() =>
                  setDarkMode(!darkMode)
                }
                className="absolute top-4 right-4 bg-white/90 dark:bg-slate-700 p-2 rounded-full shadow border"
              >
                {darkMode
                  ? <Sun size={18} />
                  : <Moon size={18} />}
              </button>

              <div
                className="absolute bottom-0 left-0 right-0 text-white p-4 text-lg font-semibold tracking-wide"
                style={{
                  background: themeColor,
                }}
              >
                Smart Planner
              </div>
            </div>

            <div className="md:col-span-2 p-6">

              <div className="flex items-center justify-between mb-6">

                <button
                  onClick={prevMonth}
                  className="px-3 py-2 rounded-lg border shadow-sm hover:scale-105 transition"
                >
                  <ChevronLeft />
                </button>

                <h2 className="text-2xl font-semibold tracking-tight">
                  {monthName}
                </h2>

                <button
                  onClick={nextMonth}
                  className="px-3 py-2 rounded-lg border shadow-sm hover:scale-105 transition"
                >
                  <ChevronRight />
                </button>

              </div>

              <div className="grid grid-cols-7 gap-3 text-center text-sm font-medium mb-3 opacity-80">
                {[
                  "Sun",
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                ].map((d) => (
                  <div key={d}>
                    {d}
                  </div>
                ))}
              </div>

              <div
                ref={gridRef}
                className="grid grid-cols-7 gap-3"
                onMouseUp={handleMouseUp}
              >
                {days.map((day) => {

                  const key = formatKey(day);

                  const selectedStart =
                    isSameDay(day, startDate);

                  const selectedEnd =
                    isSameDay(day, endDate);

                  const between =
                    isBetween(
                      day,
                      startDate,
                      endDate
                    );

                  const holiday =
                    holidays[key];

                  return (
                    <motion.div
                      key={key}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className={`p-3 rounded-xl cursor-pointer border shadow-sm text-center relative transition-all ${
                        darkMode
                          ? "bg-slate-700 border-slate-600 hover:bg-slate-600"
                          : "bg-white border-slate-300 hover:bg-slate-50"
                      }`}
                      style={{
                        background:
                          selectedStart ||
                          selectedEnd
                            ? themeColor
                            : between
                            ? "#dbeafe"
                            : undefined,
                        color:
                          selectedStart ||
                          selectedEnd
                            ? "white"
                            : undefined,
                      }}
                      onMouseDown={() =>
                        handleMouseDown(day)
                      }
                      onMouseEnter={() =>
                        handleMouseEnter(day)
                      }
                      onClick={() =>
                        setSelectedDay(day)
                      }
                    >
                      {day.getDate()}

                      {holiday && (
                        <div className="absolute bottom-1 right-1 text-red-500 text-xs">
                          ●
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8">

                <h3 className="font-semibold mb-2 text-base">
                  Notes for selected day
                </h3>

                {selectedDay && (
                  <>
                    <textarea
                      className="w-full border rounded-xl p-3 shadow-sm text-black"
                      placeholder="Add note and press Enter"
                      onKeyDown={(e) => {
                        if (
                          e.key === "Enter"
                        ) {
                          addNote(
                            selectedDay,
                            e.currentTarget.value
                          );
                          e.currentTarget.value =
                            "";
                        }
                      }}
                    />

                    <ul className="mt-3 text-sm space-y-1">
                      {(
                        notes[
                          formatKey(
                            selectedDay
                          )
                        ] || []
                      ).map(
                        (note, i) => (
                          <li key={i}>
                            • {note}
                          </li>
                        )
                      )}
                    </ul>
                  </>
                )}

              </div>

              <div className="mt-6 text-sm opacity-80">

                {startDate && (
                  <div>
                    Start: {startDate.toDateString()}
                  </div>
                )}

                {endDate && (
                  <div>
                    End: {endDate.toDateString()}
                  </div>
                )}

              </div>

            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
