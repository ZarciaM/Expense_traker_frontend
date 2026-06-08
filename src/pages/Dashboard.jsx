import React, { useEffect, useMemo, useState } from 'react'
import { dashboardStyles, trendStyles, chartStyles, animations } from '../assets/dummyStyles'
import {
  GAUGE_COLORS,
  COLORS,
  INCOME_CATEGORY_ICONS,
  EXPENSE_CATEGORY_ICONS
} from '../assets/color'
import { getTimeFrameRange, getPreviousTimeFrameRange, calculateData } from '../components/Helpers';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';
import {
  ArrowDown,
  BarChart2,
  ChevronDown,
  ChevronUp,
  PieChart as PieChartIcon,
  DollarSign,
  PiggyBank,
  Plus,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Wallet,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import FinancialCard from '../components/FinancialCard';
import GaugeCard from '../components/GaugeCard';
import { Cell, Legend, Pie, ResponsiveContainer, Tooltip, PieChart } from 'recharts';
import AddTransactionModal from '../components/Add';

const API_BASE = import.meta.env.VITE_API_URL; 

const getAuthHeaders = () => {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

function toIsoWithClientTime(dateValue) {
  if (!dateValue) return new Date().toISOString();

  if (typeof dateValue === "string" && dateValue.length === 10) {
    const now = new Date();
    const hhmmss = now.toTimeString().slice(0, 8);
    const combined = new Date(`${dateValue}T${hhmmss}`);
    return combined.toISOString();
  }

  try {
    return new Date(dateValue).toISOString();
  } catch {
    return new Date().toISOString();
  }
}

const Dashboard = () => {
  const {
    transactions: outletTransactions = [],
    timeFrame = "monthly",
    setTimeFrame = () => {},
    refreshTransactions
  } = useOutletContext();

  const [showModal, setShowModal] = useState(false);
  const [gaugeData, setGaugeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [overviewMeta, setOverviewMeta] = useState({});
  const [showAllIncome, setShowAllIncome] = useState(false);
  const [showAllExpense, setShowAllExpense] = useState(false);

  const [newTransaction, setNewTransaction] = useState({
    date: new Date().toISOString().split("T")[0],
    description: "",
    amount: "",
    type: "expense",
    category: "Food",
  });

  const timeFrameRange = useMemo(() => getTimeFrameRange(timeFrame), [timeFrame]);
  const prevTimeFrameRange = useMemo(() => getPreviousTimeFrameRange(timeFrame), [timeFrame]);

  const isDateInRange = (date, start, end) => {
    const transactionDate = new Date(date);
    const startDate = new Date(start);
    const endDate = new Date(end);
    transactionDate.setHours(0, 0, 0, 0);
    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);
    return transactionDate >= startDate && transactionDate <= endDate;
  };

  const filteredTransactions = useMemo(
    () => (outletTransactions || []).filter((t) =>
      isDateInRange(t.date, timeFrameRange.start, timeFrameRange.end)
    ),
    [outletTransactions, timeFrameRange]
  );

  const prevFilteredTransactions = useMemo(
    () => (outletTransactions || []).filter((t) =>
      isDateInRange(t.date, prevTimeFrameRange.start, prevTimeFrameRange.end)
    ),
    [outletTransactions, prevTimeFrameRange]
  );

  const currentTimeFrameData = useMemo(() => {
    const data = calculateData(filteredTransactions);
    data.savings = data.income - data.expenses;
    return data;
  }, [filteredTransactions]);

  const prevTimeFrameData = useMemo(() => {
    const data = calculateData(prevFilteredTransactions);
    data.savings = data.income - data.expenses;
    return data;
  }, [prevFilteredTransactions]);

  useEffect(() => {
    const maxValues = {
      income: Math.max(currentTimeFrameData.income, 5000),
      expenses: Math.max(currentTimeFrameData.expenses, 3000),
      savings: Math.max(Math.abs(currentTimeFrameData.savings), 2000),
    };

    setGaugeData([
      { name: "Income", value: currentTimeFrameData.income, max: maxValues.income },
      { name: "Spent", value: currentTimeFrameData.expenses, max: maxValues.expenses },
      { name: "Savings", value: currentTimeFrameData.savings, max: maxValues.savings },
    ]);
  }, [currentTimeFrameData, timeFrame]);

  const displayIncome =
    timeFrame === "monthly" && typeof overviewMeta.monthlyIncome === "number"
      ? overviewMeta.monthlyIncome
      : currentTimeFrameData.income;

  const displayExpenses =
    timeFrame === "monthly" && typeof overviewMeta.monthlyExpense === "number"
      ? overviewMeta.monthlyExpense
      : currentTimeFrameData.expenses;

  const displaySavings =
    timeFrame === "monthly" && typeof overviewMeta.savings === "number"
      ? overviewMeta.savings
      : currentTimeFrameData.savings;

  const expenseChange = useMemo(() => {
    const prev = prevTimeFrameData.expenses;
    const curr = displayExpenses;
    if (!prev) {
      if (!curr) return 0;
      return 100;
    }
    return Math.round(((curr - prev) / prev) * 100);
  }, [prevTimeFrameData, displayExpenses]);

  const incomeChange = useMemo(() => {
    const prev = prevTimeFrameData.income;
    const curr = displayIncome;
    if (!prev) {
      if (!curr) return 0;
      return 100;
    }
    return Math.round(((curr - prev) / prev) * 100);
  }, [prevTimeFrameData, displayIncome]);

  const financialOverviewData = useMemo(() => {
    if (
      timeFrame === "monthly" &&
      overviewMeta.expenseDistribution &&
      Array.isArray(overviewMeta.expenseDistribution) &&
      overviewMeta.expenseDistribution.length > 0
    ) {
      return overviewMeta.expenseDistribution.map((d) => ({
        name: d.category,
        value: Math.round(Number(d.amount) || 0),
      }));
    }

    const categories = {};
    filteredTransactions.forEach((transaction) => {
      if (transaction.type === "expense") {
        categories[transaction.category] =
          (categories[transaction.category] || 0) + transaction.amount;
      }
    });

    return Object.keys(categories).map((category) => ({
      name: category,
      value: Math.round(categories[category]),
    }));
  }, [filteredTransactions, overviewMeta, timeFrame]);

  const serverRecent = overviewMeta.recentTransactions || [];
  const serverRecentIncome = serverRecent
    .filter((t) => t.type === "income")
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const serverRecentExpense = serverRecent
    .filter((t) => t.type === "expense")
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const incomeTransactions = useMemo(
    () => filteredTransactions
      .filter((t) => t.type === "income")
      .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [filteredTransactions]
  );

  const expenseTransactions = useMemo(
    () => filteredTransactions
      .filter((t) => t.type === "expense")
      .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [filteredTransactions]
  );

  const incomeListForDisplay =
    timeFrame === "monthly" && serverRecentIncome.length > 0
      ? serverRecentIncome
      : incomeTransactions;

  const expenseListForDisplay =
    timeFrame === "monthly" && serverRecentExpense.length > 0
      ? serverRecentExpense
      : expenseTransactions;

  const displayedIncome = showAllIncome
    ? incomeListForDisplay
    : incomeListForDisplay.slice(0, 3);

  const displayedExpense = showAllExpense
    ? expenseListForDisplay
    : expenseListForDisplay.slice(0, 3);

  const fetchDashboardOverview = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/api/dashboard`, {
        headers: { ...getAuthHeaders() },
      });

      if (response?.data?.success) {
        const data = response.data.data;
        const recent = (data.recentTransactions || []).map((item) => {
          const typeFromServer = item.type || (item.category ? "expense" : "income");
          const amountNum = Number(item.amount) || 0;
          const isoDate = item.date
            ? new Date(item.date).toISOString()
            : item.createdAt
              ? new Date(item.createdAt).toISOString()
              : new Date().toISOString();

          return {
            id: item._id || item.id || Date.now() + Math.random(),
            date: isoDate,
            description:
              item.description ||
              item.note ||
              item.title ||
              (typeFromServer === "income"
                ? item.source || "Income"
                : item.category || "Expense"),
            amount: amountNum,
            type: typeFromServer,
            category: item.category || (typeFromServer === "income" ? "Salary" : "Other"),
            raw: item,
          };
        });

        setOverviewMeta((prev) => ({
          ...prev,
          monthlyIncome: Number(data.monthlyIncome || 0),
          monthlyExpense: Number(data.monthlyExpense || 0),
          savings:
            typeof data.savings !== "undefined"
              ? Number(data.savings)
              : Number(data.monthlyIncome || 0) - Number(data.monthlyExpense || 0),
          savingsRate:
            typeof data.savingsRate !== "undefined" ? data.savingsRate : null,
          spendByCategory: data.spendByCategory || {},
          expenseDistribution: data.expenseDistribution || [],
          recentTransactions: recent,
        }));

        if (timeFrame === "monthly") {
          const monthlyIncome = Number(data.monthlyIncome || 0);
          const monthlyExpense = Number(data.monthlyExpense || 0);
          const savings =
            typeof data.savings !== "undefined"
              ? Number(data.savings)
              : monthlyIncome - monthlyExpense;

          const maxValues = {
            income: Math.max(monthlyIncome, 5000),
            expenses: Math.max(monthlyExpense, 3000),
            savings: Math.max(Math.abs(savings), 2000),
          };

          setGaugeData([
            { name: "Income", value: monthlyIncome, max: maxValues.income },
            { name: "Spent", value: monthlyExpense, max: maxValues.expenses },
            { name: "Savings", value: savings, max: maxValues.savings },
          ]);
        }
      } else {
        console.warn("Dashboard endpoint returned success:false", response?.data);
      }
    } catch (err) {
      console.error("Failed to fetch dashboard overview:", err?.response || err.message || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardOverview();
  }, [timeFrame]);

  const handleAddTransaction = async () => {
    if (!newTransaction.description || !newTransaction.amount) return;

    const payload = {
      description: newTransaction.description,
      amount: Number(newTransaction.amount),
      date: toIsoWithClientTime(newTransaction.date),
      type: newTransaction.type,
      category: newTransaction.category,
    };

    try {
      setLoading(true);
      if (newTransaction.type === "income") {
        await axios.post(`${API_BASE}/api/income/add`, payload, {
          headers: { ...getAuthHeaders() },
        });
      } else {
        await axios.post(`${API_BASE}/api/expense/add`, payload, {
          headers: { ...getAuthHeaders() },
        });
      }

      await refreshTransactions();
      await fetchDashboardOverview();

      setNewTransaction({
        date: new Date().toISOString().split("T")[0],
        description: "",
        amount: "",
        type: "expense",
        category: "Food",
      });
      setShowModal(false);
    } catch (err) {
      console.error("Failed to add transaction:", err?.response || err.message || err);
    } finally {
      setLoading(false);
    }
  };

  const getSavingsRateColor = (rate) => {
    if (rate >= 30) return "text-[#4CAF50]";
    if (rate >= 15) return "text-[#81C784]";
    if (rate >= 0) return "text-[#FBB931]";
    return "text-[#FF6347]";
  };

  return (
    <div className={`${dashboardStyles.container} ${animations.fadeIn}`}>
      <div className={`${dashboardStyles.headerContainer} ${animations.slideUp}`}>
        <div className={dashboardStyles.headerContent}>
          <div>
            <h1 className={dashboardStyles.headerTitle}>Finance Dashboard</h1>
            <p className={dashboardStyles.headerSubtitle}>
              Track your income and expenses, and gain insights into your financial health.
            </p>
            <div>
              <button
                onClick={() => setShowModal(true)}
                className={`${dashboardStyles.addButton} ${animations.hoverScale}`}
              >
                <Plus size={20} />
                Add Transaction
              </button>
            </div>
          </div>
        </div>

        <div className={dashboardStyles.timeFrameContainer}>
          <div className={dashboardStyles.timeFrameWrapper}>
            {["daily", "weekly", "monthly", "yearly"].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeFrame(tf)}
                className={dashboardStyles.timeFrameButton(timeFrame === tf)}
              >
                {tf.charAt(0).toUpperCase() + tf.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className={dashboardStyles.summaryGrid}>
        <FinancialCard
          icon={
            <div className={`${dashboardStyles.walletIconContainer} ${animations.hoverScale}`}>
              <Wallet className="w-5 h-5 text-[#4CAF50]" />
            </div>
          }
          label="Wallet Balance"
          value={`$${Math.round(displayIncome - displayExpenses).toLocaleString()}`}
          additionalContent={
            <div className="flex items-center gap-2 mt-2 text-sm">
              <span className={dashboardStyles.balanceBadge}>
                +${Math.round(displayIncome).toLocaleString()}
              </span>
              <span className={dashboardStyles.expenseBadge}>
                -${Math.round(displayExpenses).toLocaleString()}
              </span>
            </div>
          }
        />

        <FinancialCard
          icon={
            <div className={`${dashboardStyles.arrowDownIconContainer} ${animations.hoverScale}`}>
              <ArrowDown className="w-5 h-5 text-[#FF6347]" />
            </div>
          }
          label={`${timeFrameRange.label} Expense`}
          value={`$${Math.round(displayExpenses).toLocaleString()}`}
          additionalContent={
            <div className={`mt-2 text-xs flex items-center gap-1 ${expenseChange >= 0 ? trendStyles.positive : trendStyles.negative}`}>
              {expenseChange >= 0
                ? <TrendingUp className="w-4 h-4" />
                : <TrendingDown className="w-4 h-4" />
              }
              <span>
                {Math.abs(expenseChange)}%{" "}
                {expenseChange >= 0 ? "increase" : "decrease"} from{" "}
                {prevTimeFrameRange.label}
              </span>
            </div>
          }
        />

        <FinancialCard
          icon={
            <div className={`${dashboardStyles.piggyBankIconContainer} ${animations.hoverScale}`}>
              <PiggyBank className="w-5 h-5 text-[#81C784]" />
            </div>
          }
          label={`${timeFrameRange.label} Savings`}
          value={`$${Math.round(displaySavings).toLocaleString()}`}
          additionalContent={
            <div className="flex mt-2 text-xs gap-2 items-center flex-wrap">
              <div className="flex items-center gap-1 text-[#81C784]">
                <BarChart2 className="w-4 h-4" />
                <span>
                  {displayIncome > 0
                    ? `${Math.round((displaySavings / displayIncome) * 100)}%`
                    : "0%"}{" "}
                  of income saved
                </span>
              </div>
              {typeof overviewMeta.savingsRate === "number" && (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSavingsRateColor(overviewMeta.savingsRate)} border border-current/20 ${animations.pulse}`}>
                  {overviewMeta.savingsRate}%
                </span>
              )}
            </div>
          }
        />
      </div>

      {/* Gauge */}
      <div className={dashboardStyles.gaugeGrid}>
        {gaugeData.map((gauge, index) => (
          <div key={gauge.name} className={`${animations.fadeInUp}`} style={{ animationDelay: `${index * 0.1}s` }}>
            <GaugeCard
              gauge={gauge}
              colorInfo={GAUGE_COLORS[gauge.name]}
              timeFrameLabel={timeFrameRange.label}
            />
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className={`${dashboardStyles.pieChartContainer} ${animations.fadeInRight}`}>
        <div className={dashboardStyles.pieChartHeader}>
          <h3 className={dashboardStyles.pieChartTitle}>
            <PieChartIcon className="w-6 h-6 text-[#FBB931]" />
            Expense Distribution
            <span className={dashboardStyles.listSubtitle}> ({timeFrameRange.label})</span>
          </h3>
        </div>

        <div className={dashboardStyles.pieChartHeight} style={{ height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart className={chartStyles.pieChart}>
              <Pie
                data={financialOverviewData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${name}: ${Math.round(percent * 100)}%`}
                labelLine={false}
              >
                {financialOverviewData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    stroke="#1F2A24"
                    strokeWidth={2}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`$${Math.round(value).toLocaleString()}`, "Amount"]}
                contentStyle={dashboardStyles.tooltipContent}
                itemStyle={dashboardStyles.tooltipItem}
              />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                formatter={(v) => (
                  <span className={dashboardStyles.legendText}>{v}</span>
                )}
                iconSize={10}
                iconType="circle"
                wrapperStyle={dashboardStyles.legendWrapper}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Lists */}
      <div className={dashboardStyles.listsGrid}>

        {/* Income Column */}
        <div className={`${dashboardStyles.listContainer} ${animations.fadeInLeft}`}>
          <div className={dashboardStyles.listHeader}>
            <h3 className={dashboardStyles.listTitle}>
              <TrendingUp className="w-6 h-6 text-[#4CAF50]" /> Recent Income{" "}
              <span className={dashboardStyles.listSubtitle}>({timeFrameRange.label})</span>
            </h3>
            <span className={dashboardStyles.incomeCountBadge}>
              {incomeListForDisplay.length} records
            </span>
          </div>

          <div className={dashboardStyles.transactionList}>
            {displayedIncome.map((transaction, idx) => {
              const IconComponent =
                INCOME_CATEGORY_ICONS[transaction.category] || INCOME_CATEGORY_ICONS.Other;
              return (
                <div key={transaction.id} className={`${dashboardStyles.incomeTransactionItem} ${animations.hoverLift}`}>
                  <div className={dashboardStyles.transactionContent}>
                    <div className={`${dashboardStyles.incomeIconContainer} ${animations.hoverScale}`}>
                      {IconComponent}
                    </div>
                    <div>
                      <p className={dashboardStyles.transactionDescription}>
                        {transaction.description}
                      </p>
                      <p className={dashboardStyles.transactionCategory}>
                        {transaction.category}
                      </p>
                    </div>
                  </div>
                  <div className={dashboardStyles.transactionAmount}>
                    <p className={dashboardStyles.incomeAmount}>
                      +${Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <p className={`${dashboardStyles.transactionDate} flex items-center gap-1`}>
                      <Clock className="w-3 h-3" />
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}

            {incomeListForDisplay.length === 0 && (
              <div className={`${dashboardStyles.emptyState} ${animations.fadeIn}`}>
                <div className={`${dashboardStyles.emptyIconContainer("bg-[#4CAF50]/10")} ${animations.bounce}`}>
                  <DollarSign className="w-8 h-8 text-[#4CAF50]" />
                </div>
                <p className={dashboardStyles.emptyText}>No income transactions</p>
              </div>
            )}

            {incomeListForDisplay.length > 3 && (
              <div className={dashboardStyles.viewAllContainer}>
                <button
                  onClick={() => setShowAllIncome(!showAllIncome)}
                  className={`${dashboardStyles.viewAllButton} ${animations.transitionColors}`}
                >
                  {showAllIncome ? (
                    <><ChevronUp className="w-5 h-5" /> Show Less</>
                  ) : (
                    <><ChevronDown className="w-5 h-5" /> View All Income ({incomeListForDisplay.length})</>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Expense Column */}
        <div className={`${dashboardStyles.listContainerExpense} ${animations.fadeInRight}`}>
          <div className={dashboardStyles.listHeader}>
            <h3 className={dashboardStyles.listTitle}>
              <ArrowDown className="w-6 h-6 text-[#FF6347]" /> Recent Expenses{" "}
              <span className={dashboardStyles.listSubtitle}>({timeFrameRange.label})</span>
            </h3>
            <span className={dashboardStyles.expenseCountBadge}>
              {expenseListForDisplay.length} records
            </span>
          </div>

          <div className={dashboardStyles.transactionList}>
            {displayedExpense.map((transaction, idx) => {
              const IconComponent =
                EXPENSE_CATEGORY_ICONS[transaction.category] || EXPENSE_CATEGORY_ICONS.Other;
              return (
                <div key={transaction.id} className={`${dashboardStyles.expenseTransactionItem} ${animations.hoverLift}`}>
                  <div className={dashboardStyles.transactionContent}>
                    <div className={`${dashboardStyles.expenseIconContainer} ${animations.hoverScale}`}>
                      {IconComponent}
                    </div>
                    <div>
                      <p className={dashboardStyles.transactionDescription}>
                        {transaction.description}
                      </p>
                      <p className={dashboardStyles.transactionCategory}>
                        {transaction.category}
                      </p>
                    </div>
                  </div>
                  <div className={dashboardStyles.transactionAmount}>
                    <p className={dashboardStyles.expenseAmount}>
                      -${Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <p className={`${dashboardStyles.transactionDate} flex items-center gap-1`}>
                      <Clock className="w-3 h-3" />
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}

            {expenseListForDisplay.length === 0 && (
              <div className={`${dashboardStyles.emptyState} ${animations.fadeIn}`}>
                <div className={`${dashboardStyles.emptyIconContainer("bg-[#FF6347]/10")} ${animations.bounce}`}>
                  <ShoppingCart className="w-8 h-8 text-[#FF6347]" />
                </div>
                <p className={dashboardStyles.emptyText}>No expense transactions</p>
              </div>
            )}

            {expenseListForDisplay.length > 3 && (
              <div className={dashboardStyles.viewAllContainer}>
                <button
                  onClick={() => setShowAllExpense(!showAllExpense)}
                  className={`${dashboardStyles.viewAllButtonExpense} ${animations.transitionColors}`}
                >
                  {showAllExpense ? (
                    <><ChevronUp className="w-5 h-5" /> Show Less</>
                  ) : (
                    <><ChevronDown className="w-5 h-5" /> View All Expenses ({expenseListForDisplay.length})</>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Modal */}
      <AddTransactionModal
        showModal={showModal}
        setShowModal={setShowModal}
        newTransaction={newTransaction}
        setNewTransaction={setNewTransaction}
        handleAddTransaction={handleAddTransaction}
        loading={loading}
      />
    </div>
  );
};

export default Dashboard;