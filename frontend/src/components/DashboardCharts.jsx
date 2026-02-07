import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ChefHat, Star, Clock, Activity } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

function DashboardCharts({ stats }) {
  if (!stats) return null;

  // Format rating data for charts
  const ratingData = stats.ratings.map(r => ({
    name: `${r.star} Stars`,
    count: r.count
  }));

  // Format cuisine data
  const cuisineData = stats.cuisines.map(c => ({
    name: c.cuisine || 'Unspecified',
    value: c.count
  }));

  return (
    <div className="dashboard-metrics">
      {/* Top Cards Row */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon blue"><ChefHat size={24} /></div>
          <div className="metric-info">
            <h3>Total Recipes</h3>
            <p>{stats.total_matches}</p>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon yellow"><Star size={24} /></div>
          <div className="metric-info">
            <h3>Top Rating</h3>
            <p>{ratingData[0]?.name || 'N/A'}</p>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon green"><Activity size={24} /></div>
          <div className="metric-info">
            <h3>Top Cuisine</h3>
            <p>{cuisineData[0]?.name || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-container">
        {/* Rating Distribution Bar Chart */}
        <div className="chart-wrapper">
          <h4>Rating Distribution</h4>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <BarChart data={ratingData}>
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cuisine Distribution Pie Chart */}
        <div className="chart-wrapper">
          <h4>Cuisine Breakdown (Top 5)</h4>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={cuisineData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {cuisineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend">
            {cuisineData.map((entry, index) => (
              <div key={index} className="legend-item">
                <span className="dot" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                <span>{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardCharts;