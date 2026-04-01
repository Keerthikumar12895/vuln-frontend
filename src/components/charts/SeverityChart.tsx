import { PieChart, Pie, Tooltip } from "recharts";

const SeverityChart = ({ data }: any) => {
  return (
    <PieChart width={300} height={300}>
      <Pie
        data={data}
        dataKey="count"
        nameKey="severity"
        outerRadius={100}
      />
      <Tooltip />
    </PieChart>
  );
};

export default SeverityChart;