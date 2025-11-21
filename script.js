// Define margins and the overall dimensions of the chart.
const margin = {top: 40, right: 20, bottom: 50, left: 60};
const container = d3.select('.chart-container');
// Calculate width based on the container's width to make the chart responsive.
const width = parseInt(container.style('width')) - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

// Create an SVG element and append a group translated by the margins.
const svg = container.select('svg')
  .attr('width', width + margin.left + margin.right)
  .attr('height', height + margin.top + margin.bottom)
  .append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`);

// Tooltip selection for showing data on hover.
const tooltip = d3.select('.tooltip');

// Load data from our CSV file. D3 automatically parses CSV rows into objects.
d3.csv('belize_tourism_arrivals.csv').then(data => {
  // Cast year and arrivals to numeric values.
  data.forEach(d => {
    d.year = +d.year;
    d.arrivals = +d.arrivals;
  });

  // Create scales. The x-scale is linear because the year is numeric,
  // and the y-scale is linear for the number of arrivals.
  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.year))
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.arrivals)]).nice()
    .range([height, 0]);

  // Add X axis to the chart. Format ticks as integers (no comma or decimals).
  svg.append('g')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(x).tickFormat(d3.format('d')));

  // Add Y axis to the chart. Use SI format for large numbers.
  svg.append('g')
    .call(d3.axisLeft(y).ticks(6).tickFormat(d3.format('.2s')));

  // Axis labels: X-axis label at the bottom and Y-axis label rotated.
  svg.append('text')
    .attr('class', 'axis-label')
    .attr('x', width / 2)
    .attr('y', height + margin.bottom - 10)
    .attr('text-anchor', 'middle')
    .text('Year');

  svg.append('text')
    .attr('class', 'axis-label')
    .attr('transform', 'rotate(-90)')
    .attr('x', -height / 2)
    .attr('y', -margin.left + 15)
    .attr('text-anchor', 'middle')
    .text('Number of Arrivals');

  // Define the line generator. It maps data points to SVG path commands.
  const line = d3.line()
    .x(d => x(d.year))
    .y(d => y(d.arrivals));

  // Append the path for the line and animate it drawing across the chart.
  const path = svg.append('path')
    .datum(data)
    .attr('class', 'line')
    .attr('d', line);

  // Animate the line drawing using stroke-dasharray/dashoffset.
  const totalLength = path.node().getTotalLength();
  path
    .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
    .attr('stroke-dashoffset', totalLength)
    .transition()
    .duration(2000)
    .attr('stroke-dashoffset', 0);

  // Add circles at each data point for interactivity.
  svg.selectAll('.dot')
    .data(data)
    .enter().append('circle')
    .attr('class', 'dot')
    .attr('cx', d => x(d.year))
    .attr('cy', d => y(d.arrivals))
    .attr('r', 4)
    .on('mouseover', function(event, d) {
      // Enlarge the dot when hovered.
      d3.select(this).transition().attr('r', 6);
      // Show the tooltip with formatted values.
      tooltip.transition().style('opacity', 1);
      tooltip.html(`<strong>${d.year}</strong><br>${d3.format(',')(d.arrivals)} arrivals`)
        .style('left', (event.pageX + 10) + 'px')
        .style('top', (event.pageY - 28) + 'px');
    })
    .on('mouseout', function() {
      // Reset dot size and hide tooltip on mouseout.
      d3.select(this).transition().attr('r', 4);
      tooltip.transition().style('opacity', 0);
    });
})
.catch(error => {
  // Handle errors gracefully in the console.
  console.error('Error loading or parsing data:', error);
});

