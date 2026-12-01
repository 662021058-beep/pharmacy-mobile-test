const lookbackDays = 90;
const leadTimeDays = 7;
const branches = Array.from({ length: 6 }, (_, index) => `สาขา ${index + 1}`);
const safetyStockPerBranch = 5;
const safetyStock = safetyStockPerBranch * branches.length;

const samples = [
  ['P027', 'ยาหม่องสมุนไพร', 'cream', 'กระปุก', 310, [5, 6, 6, 5, 6, 5]],
  ['P026', 'ยาดมสมุนไพร', 'ยาดม', 'หลอด', 280, [7, 6, 8, 5, 7, 6]],
  ['P025', 'ยาดมแบบกระปุก', 'ยาดม', 'กระปุก', 310, [6, 5, 7, 6, 5, 6]],
  ['P024', 'ยาหม่องชนิดขี้ผึ้ง', 'cream', 'กระปุก', 220, [5, 5, 6, 5, 5, 6]],
  ['P023', 'ยาแก้ไอมะขามป้อม', 'liquid', 'ขวด', 260, [6, 5, 7, 6, 5, 6]],
  ['P022', 'ยาแก้ไอชนิดน้ำ', 'liquid', 'ขวด', 290, [5, 6, 5, 5, 6, 5]],
  ['P021', 'แผ่นแปะแก้ปวด', 'supplies', 'ซอง', 190, [3, 4, 3, 2, 4, 3]],
];

export const SIMULATED_INVENTORY = samples.map(([code, name, type, unit, stock, dailyUsage]) => {
  const branchUsage = branches.map((branch, index) => ({
    branch,
    quantity: dailyUsage[index] * lookbackDays,
  }));
  const dispensed = branchUsage.reduce((total, entry) => total + entry.quantity, 0);

  return {
    id: `demo-${code}`,
    product_code: code,
    product_name: name,
    product_type: type,
    unit,
    total_quantity: stock,
    reorder_point: Math.ceil(dispensed * leadTimeDays / lookbackDays) + safetyStock,
    reorder_point_inputs: {
      lookback_days: lookbackDays,
      average_daily_usage: dispensed / lookbackDays,
      lead_time_days: leadTimeDays,
      safety_stock: safetyStock,
      simulated_branches: branches.length,
      simulated_branch_usage: branchUsage,
    },
  };
});
