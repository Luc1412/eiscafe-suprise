const berlinDate = new Intl.DateTimeFormat("sv-SE", {
  dateStyle: "short",
  timeZone: "Europe/Berlin",
});

const germanDate = new Intl.DateTimeFormat("de-DE", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export const winterBreak = {
  from: "2026-11-12",
  through: "2027-01-09",
};

export const adventWeekends = [
  { from: "2026-11-28", through: "2026-11-29" },
  { from: "2026-12-05", through: "2026-12-06" },
  { from: "2026-12-12", through: "2026-12-13" },
  { from: "2026-12-19", through: "2026-12-20" },
];

const adventHours = { opens: "13:00", closes: "18:00" };
export const adventHoursLabel = "13 bis 18 Uhr";

export function formatDate(date: string) {
  return germanDate.format(new Date(date));
}

export function getOpeningHoursSeason(now = new Date()) {
  const today = berlinDate.format(now);
  const winterBreakActive =
    today >= winterBreak.from && today <= winterBreak.through;

  return {
    winterBreakActive,
    showAdventHours:
      winterBreakActive &&
      adventWeekends.some(({ through }) => today <= through),
  };
}

function shiftDate(date: string, days: number) {
  const shifted = new Date(date);
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted.toISOString().slice(0, 10);
}

export function getWinterOpeningHoursSpecification() {
  const openingHours = [];
  let closedFrom = winterBreak.from;

  for (const { from, through } of adventWeekends) {
    openingHours.push(
      {
        "@type": "OpeningHoursSpecification",
        validFrom: closedFrom,
        validThrough: shiftDate(from, -1),
        opens: "00:00",
        closes: "00:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        validFrom: from,
        validThrough: through,
        ...adventHours,
      },
    );
    closedFrom = shiftDate(through, 1);
  }

  return [
    ...openingHours,
    {
      "@type": "OpeningHoursSpecification",
      validFrom: closedFrom,
      validThrough: winterBreak.through,
      opens: "00:00",
      closes: "00:00",
    },
  ];
}
