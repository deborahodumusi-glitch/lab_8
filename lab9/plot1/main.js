"use strict";

/* CONFIGURATION VARIABLES */
let svgWidth = 700;
let svgHeight = 450;
let margin = 50;
let chartWidth = svgWidth - margin * 2;
let chartHeight = svgHeight - margin * 2;

d3.select("#container").style("width", String(svgWidth) + "px");

let svg = d3.select("#canvas").append("svg")
  .attr("width", svgWidth)
  .attr("height", svgHeight);

/* DATASET (Minimum 3 properties, 9 observations)
   Assumed data includes: phoneUseMinutes (X), restLevel (Y), sleepDuration (Radius) */
let dataset = [
    { date: "2025-10-01", phoneUseMinutes: 120, restLevel: 3, sleepDuration: 6.5, dayType: "Weekday" },
    { date: "2025-10-02", phoneUseMinutes: 240, restLevel: 1, sleepDuration: 5.0, dayType: "Weekday" },
    { date: "2025-10-03", phoneUseMinutes: 90, restLevel: 4, sleepDuration: 8.0, dayType: "Weekday" },
    { date: "2025-10-04", phoneUseMinutes: 30, restLevel: 5, sleepDuration: 8.5, dayType: "Weekday" },
    { date: "2025-10-05", phoneUseMinutes: 180, restLevel: 2, sleepDuration: 6.0, dayType: "Weekend" },
    { date: "2025-10-06", phoneUseMinutes: 60, restLevel: 4, sleepDuration: 7.5, dayType: "Weekend" },
    { date: "2025-10-07", phoneUseMinutes: 150, restLevel: 3, sleepDuration: 6.8, dayType: "Weekday" },
    { date: "2025-10-08", phoneUseMinutes: 45, restLevel: 4, sleepDuration: 7.0, dayType: "Weekday" },
    { date: "2025-10-09", phoneUseMinutes: 200, restLevel: 1, sleepDuration: 5.5, dayType: "Weekday" }
];

/* REQUIRED: Array.sort() Usage
   Sorts the data by the radius property (sleepDuration) in ASCENDING order.
   This ensures smaller circles are drawn first (in the back) so they are not hidden by larger ones. */
dataset.sort(function(a, b) {
    // Sorts from smallest sleepDuration (a) to largest sleepDuration (b)
    return a.sleepDuration - b.sleepDuration; 
});

/* SCALES */
let rDomain = d3.extent(dataset, d => d.sleepDuration);

let xScale = d3.scaleLinear()
  .domain([0, d3.max(dataset, d => d.phoneUseMinutes) + 50])
  .range([margin, svgWidth - margin - 150]); // Adjusted range to fit key

let yScale = d3.scaleLinear()
  .domain([5.5, 0]) // 5.5 at top, 0 at bottom
  .range([margin, svgHeight - margin]);

let radiusScale = d3.scaleLinear()
  .domain([rDomain[0], rDomain[1]])
  .range([5, 20]); // Min and max radius size in pixels

/* PLOT DOTS (X: Phone Use, Y: Rest Level, Radius: Sleep Duration) */
svg.selectAll("circle.point")
  .data(dataset)
  .join("circle")
  .attr("class", "point")
  .attr("r", d => radiusScale(d.sleepDuration))
  .attr("cx", d => xScale(d.phoneUseMinutes))
  .attr("cy", d => yScale(d.restLevel))
  .attr("fill", "coral")
  .attr("opacity", 0.7)
  .attr("stroke", "black")
  .attr("stroke-width", 1.0);

/* AXES */
svg.append("g").attr("transform", "translate(" + margin + ", 0)").call(d3.axisLeft(yScale).ticks(6)); 
svg.append("g").attr("transform", "translate(0, " + (svgHeight - margin) + ")").call(d3.axisBottom(xScale));

/* AXIS LABELS */
svg.append("text").attr("x", (svgWidth - 150) / 2).attr("y", svgHeight - (margin / 2)).attr("text-anchor", "middle")
    .text("Evening Phone Use Before Bed (minutes)");
svg.append("text").attr("x", -svgHeight / 2).attr("y", margin / 2).attr("text-anchor", "middle").attr("transform", "rotate(-90)")
    .text("Morning Rest Level (0=low, 5=high)");

/* KEY */
let keyX = svgWidth - 140; 
let keyY = margin;
svg.append("text").attr("x", keyX).attr("y", keyY).attr("font-weight", "bold").text("Radius Key: Sleep Duration");
let keyValues = [
    { value: rDomain[1], label: "Max: " + rDomain[1].toFixed(1) + " hrs" },
    { value: (rDomain[0] + rDomain[1]) / 2, label: "Avg: " + ((rDomain[0] + rDomain[1]) / 2).toFixed(1) + " hrs" },
    { value: rDomain[0], label: "Min: " + rDomain[0].toFixed(1) + " hrs" }
];
let currentY = keyY + 20;
keyValues.forEach(d => {
    let r = radiusScale(d.value);
    svg.append("circle").attr("cx", keyX + 20).attr("cy", currentY + r) 
        .attr("r", r).attr("fill", "coral").attr("opacity", 0.7).attr("stroke", "black");
    svg.append("text").attr("x", keyX + 45).attr("y", currentY + r + 4).text(d.label).attr("font-size", "12px");
    currentY += r * 2 + 10; 
});