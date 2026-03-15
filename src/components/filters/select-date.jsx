import { useState } from "react";
import moment from "moment";

import { Calendar } from "../../ui/Calendar";
import useNewsStore from "../../store/newsStore";
import { getTime } from "../../utils/getTime";

export function SelectDateRange() {
  const [showCalendar, setShowCalendar] = useState(false);

  const {
    sortFor,
    setSortFor,
    resetNumericFilters,
    setCreatedAtGreaterThanTimeStamp,
    setCreatedDateRange,
    numericFilters,
  } = useNewsStore();

  const parseDates = () => {
    if (!numericFilters) return { start: null, end: null };

    let start, end;

    numericFilters.split(",").forEach((filter) => {
      if (filter.startsWith("created_at_i>=")) {
        const timestamp = filter.split(">=")[1];

        start = moment.unix(timestamp);
      }

      if (filter.startsWith("created_at_i<=")) {
        const timestamp = filter.split("<=")[1];
        end = moment.unix(timestamp);
      }
    });

    return {
      start: start?.isValid() ? start.toDate() : null,
      end: end?.isValid() ? end.toDate() : null,
    };
  };

  const selectRangeHandler = (range) => {
    if (range?.from && range?.to) {
      const startTimestamp = moment(range.from).unix();
      const endTimestamp = moment(range.to).unix();

      setCreatedDateRange(startTimestamp, endTimestamp);
      setShowCalendar(false);
    }
  };

  const handleClickCustomDate = () => {
    setShowCalendar((prev) => !prev);
  };

  const handleChangeTime = (e) => {
    const value = e.target.value;
    setSortFor(value);

    if (value === "all") {
      resetNumericFilters();
      setShowCalendar(false);
    } else {
      const timeStamp = getTime(value);
      setCreatedAtGreaterThanTimeStamp(timeStamp, value);
    }
  };

  const { start, end } = parseDates();

  return (
    <>
      <div className="flex items-center gap-2 ">
        <label>for </label>
        <select
          className="px-2 py-1 border rounded text-gray-300 bg-slate-800"
          value={sortFor}
          onChange={handleChangeTime}
        >
          <option value="all">All Time</option>
          <option value="24hrs">Last 24 hours</option>
          <option value="week">Past Week</option>
          <option value="month">Past Month</option>
          <option value="year">Past Year</option>
        </select>
      </div>
      <div
      //className="table-cell text-left ..."
      >
        <button
          //className="px-3 py-2 border rounded"
          value="custom"
          onClick={handleClickCustomDate}
        >
          Custom Range
        </button>
        {showCalendar && (
          <div className="calendar-container">
            <Calendar
              mode="range"
              selected={{ from: start, to: end }}
              onSelect={selectRangeHandler}
              disabled={{ after: new Date() }}
              className="calendar-popup"
            />
          </div>
        )}
      </div>
    </>
  );
}
