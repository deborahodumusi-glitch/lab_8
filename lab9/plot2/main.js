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

/* DATASET (Includes a categorical "caffeine" property) */
let rawDataset = [
    { date: "2025-10-01", phoneUseMinutes: 120, restLevel: 3, caffeine: 1, dayType: "Weekday" },
    { date: "2025-10-02", phoneUseMinutes: 240, restLevel: 1, caffeine: 0, dayType: "Weekday" },
    { date: "2025-10-03", phoneUseMinutes: 90, restLevel: 4, caffeine: 0, dayType: "Weekday" },
    { date: "2025-10-04", phoneUseMinutes: 30, restLevel: 5, caffeine: 1, dayType: "Weekday" },
    { date: "2025-10-05", phoneUseMinutes: 180, restLevel: 2, caffeine: 1, dayType: "Weekend" }, // Weekend, Caffeine
    { date: "2025-10-06", phoneUseMinutes: 60, restLevel: 4, caffeine: 0, dayType: "Weekend" },  // Weekend, No Caffeine
    { date: "2025-10-07", phoneUseMinutes: 150, restLevel: 3, caffeine: 1, dayType: "Weekday" },
    { date: "2025-10-08", phoneUseMinutes: 45, restLevel: 4, caffeine: 0, dayType: "Weekday" },
    { date: "2025-10-09", phoneUseMinutes: 200, restLevel: 1, caffeine: 0, dayType: "Weekday" },
    // Add more weekend data for better filtering example
    { date: "2025-10-12", phoneUseMinutes: 100, restLevel: 3, caffeine: 0, dayType: "Weekend" }, // Weekend, No Caffeine
    { date: "2025-10-13", phoneUseMinutes: 190, restLevel: 2, caffeine: 1, dayType: "Weekend" }  // Weekend, Caffeine
];

/* REQUIRED: Array.filter() Usage
   Filters the data to ONLY include observations from the "Weekend". */
let dataset = rawDataset.filter(function(d) {
    return d.dayType === "Weekend";
});

/* SCALES */
// Plot X-axis using Phone Use and Y-axis using Rest Level on the filtered data
let xScale = d3.scaleLinear()
  .domain([0, d3.max(rawDataset, d => d.phoneUseMinutes) + 50]) // Use raw data max for consistency
  .range([margin, svgWidth - margin - 150]); // Adjusted range to fit key

let yScale = d3.scaleLinear()
  .domain([5.5, 0]) 
  .range([margin, svgHeight - margin]);

// Color Scale for Caffeine (1=Yes, 0=No)
let colorScale = d3.scaleOrdinal()
    .domain([1, 0])
    .range(["#FF6347", "#008080"]); // Red-Orange (Caffeine) vs. Teal (No Caffeine)

/* PLOT DOTS (X: Phone Use, Y: Rest Level, Color: Caffeine Intake) */
svg.selectAll("circle.point")
  .data(dataset)
  .join("circle")
  .attr("class", "point")
  .attr("r", 10) // Fixed radius for simplicity
  .attr("cx", d => xScale(d.phoneUseMinutes))
  .attr("cy", d => yScale(d.restLevel))
  .attr("fill", d => colorScale(d.caffeine))
  .attr("opacity", 0.8)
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
svg.append("text").attr("x", keyX).attr("y", keyY).attr("font-weight", "bold").text("Color Key: Caffeine Intake");
let keyData = [
    { value: 1, label: "Yes (Caffeine)" },
    { value: 0, label: "No Caffeine" }
];
let currentY = keyY + 20;
keyData.forEach(d => {
    svg.append("circle").attr("cx", keyX + 20).attr("cy", currentY + 10) 
        .attr("r", 10).attr("fill", colorScale(d.value)).attr("opacity", 0.8).attr("stroke", "black");
    svg.append("text").attr("x", keyX + 40).attr("y", currentY + 14).text(d.label).attr("font-size", "14px");
    currentY += 30; 
});