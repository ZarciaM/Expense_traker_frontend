import React, { useState, useEffect, useMemo } from 'react';
import { Outlet } from 'react-router-dom';
import { styles, animations } from '../assets/dummyStyles';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import axios from 'axios';
import {
    Activity, ArrowDown, ArrowUp, Car, Clock, CreditCard, DollarSign,
    Gift, Home, Info, PiggyBank, RefreshCw, ShoppingCart, TrendingUp, 
    Utensils, Zap, ChevronDown, ChevronUp, PieChart
} from 'lucide-react';

const API_BASE = `${import.meta.env.VITE_API_URL}/api`;

// Mise à jour des icônes avec les nouvelles couleurs
const CATEGORY_ICONS = {
    Food: <Utensils className="w-4 h-4 text-[#FF6347]" />,
    Housing: <Home className="w-4 h-4 text-[#EA6113]" />,
    Transport: <Car className="w-4 h-4 text-[#F88F22]" />,
    Shopping: <ShoppingCart className="w-4 h-4 text-[#FBB931]" />,
    Entertainment: <Gift className="w-4 h-4 text-[#FFE3B3]" />,
    Utilities: <Zap className="w-4 h-4 text-[#FF6347]" />,
    Healthcare: <Activity className="w-4 h-4 text-[#EA6113]" />,
    Salary: <ArrowUp className="w-4 h-4 text-[#4CAF50]" />,
    Freelance: <CreditCard className="w-4 h-4 text-[#66BB6A]" />,
    Savings: <PiggyBank className="w-4 h-4 text-[#81C784]" />,
};

const filterTransactions = (transactions, frame) => {
    const now = new Date();
    const today = new Date(now).setHours(0, 0, 0, 0);

    switch (frame) {
        case "daily":
            return transactions.filter((t) => new Date(t.date) >= today);
        case "weekly": {
            const startOfWeek = new Date(today);
            startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
            return transactions.filter((t) => new Date(t.date) >= startOfWeek);
        }
        case "monthly":
            return transactions.filter((t) => {
                const d = new Date(t.date);
                return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
            });
        default:
            return transactions;
    }
};

const safeArrayFromResponse = (res) => {
    const body = res?.data;
    if (!body) return [];
    if (Array.isArray(body)) return body;
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.incomes)) return body.incomes;
    if (Array.isArray(body.expenses)) return body.expenses;
    return [];
};

const Layout = ({ onLogout, user }) => {
    const [transactions, setTransactions] = useState([]);
    const [timeFrame, setTimeFrame] = useState("monthly");
    const [loading, setLoading] = useState(false);
    const [showAllTransactions, setShowAllTransactions] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    const fetchTransactions = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const headers = token ? { Authorization: `Bearer ${token}` } : {};

            const [incomeRes, expenseRes] = await Promise.all([
                axios.get(`${API_BASE}/income/get`, { headers }),
                axios.get(`${API_BASE}/expense/get`, { headers }),
            ]);

            const incomes = safeArrayFromResponse(incomeRes).map((i) => ({ ...i, type: "income" }));
            const expenses = safeArrayFromResponse(expenseRes).map((e) => ({ ...e, type: "expense" }));

            const allTransactions = [...incomes, ...expenses]
                .map((t) => ({
                    _id: t._id,
                    id: t._id || t.id || Math.random().toString(36).slice(2),
                    description: t.description || t.title || t.note || "",
                    amount: t.amount != null ? Number(t.amount) : Number(t.value) || 0,
                    date: t.date || t.createdAt || new Date().toISOString(),
                    category: t.category || "Other",
                    type: t.type,
                    raw: t,
                }))
                .sort((a, b) => new Date(b.date) - new Date(a.date));

            setTransactions(allTransactions);
            setLastUpdated(new Date());
        } catch (err) {
            console.error("Failed to fetch transactions", err?.response || err.message || err);
        } finally {
            setLoading(false);
        }
    };

    const addTransaction = async (transaction) => {
        try {
            const token = localStorage.getItem("token");
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const endpoint = transaction.type === "income" ? "income/add" : "expense/add";
            await axios.post(`${API_BASE}/${endpoint}`, transaction, { headers });
            await fetchTransactions();
            return true;
        } catch (err) {
            console.error("Failed to add transaction", err?.response || err.message || err);
            throw err;
        }
    };

    const editTransaction = async (id, transaction) => {
        try {
            const token = localStorage.getItem("token");
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const endpoint = transaction.type === "income" ? "income/update" : "expense/update";
            await axios.put(`${API_BASE}/${endpoint}/${id}`, transaction, { headers });
            await fetchTransactions();
            return true;
        } catch (err) {
            console.error("Failed to edit transaction", err?.response || err.message || err);
            throw err;
        }
    };

    const deleteTransaction = async (id, type) => {
        try {
            const token = localStorage.getItem("token");
            const headers = token ? { Authorization: `Bearer ${token}` } : {};
            const endpoint = type === "income" ? "income/delete" : "expense/delete";
            await axios.delete(`${API_BASE}/${endpoint}/${id}`, { headers });
            await fetchTransactions();
            return true;
        } catch (err) {
            console.error("Failed to delete transaction", err?.response || err.message || err);
            throw err;
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const filteredTransactions = useMemo(
        () => filterTransactions(transactions, timeFrame),
        [transactions, timeFrame]
    );

    const stats = useMemo(() => {
        const now = new Date();
        const thirtyDaysAgo = new Date(now);
        thirtyDaysAgo.setDate(now.getDate() - 30);

        const last30DaysTransactions = transactions.filter(
            (t) => new Date(t.date) >= thirtyDaysAgo
        );

        const last30DaysIncome = last30DaysTransactions
            .filter((t) => t.type === "income")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const last30DaysExpenses = last30DaysTransactions
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const allTimeIncome = transactions
            .filter((t) => t.type === "income")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const allTimeExpenses = transactions
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const savingsRate =
            last30DaysIncome > 0
                ? Math.round(((last30DaysIncome - last30DaysExpenses) / last30DaysIncome) * 100)
                : 0;

        const last60DaysAgo = new Date(now);
        last60DaysAgo.setDate(now.getDate() - 60);

        const previous30DaysTransactions = transactions.filter((t) => {
            const date = new Date(t.date);
            return date >= last60DaysAgo && date < thirtyDaysAgo;
        });

        const previous30DaysExpenses = previous30DaysTransactions
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const expenseChange =
            previous30DaysExpenses > 0
                ? Math.round(((last30DaysExpenses - previous30DaysExpenses) / previous30DaysExpenses) * 100)
                : 0;

        // Calcul du pourcentage de changement pour les revenus
        const previous30DaysIncome = previous30DaysTransactions
            .filter((t) => t.type === "income")
            .reduce((sum, t) => sum + Number(t.amount), 0);

        const incomeChange =
            previous30DaysIncome > 0
                ? Math.round(((last30DaysIncome - previous30DaysIncome) / previous30DaysIncome) * 100)
                : 0;

        return {
            totalTransactions: transactions.length,
            last30DaysIncome,
            last30DaysExpenses,
            last30DaysSavings: last30DaysIncome - last30DaysExpenses,
            allTimeIncome,
            allTimeExpenses,
            allTimeSavings: allTimeIncome - allTimeExpenses,
            last30DaysCount: last30DaysTransactions.length,
            savingsRate,
            expenseChange,
            incomeChange,
        };
    }, [transactions]);

    const timeFrameLabel = useMemo(
        () => timeFrame === "daily" ? "Today" : timeFrame === "weekly" ? "This Week" : "This Month",
        [timeFrame]
    );

    const outletContext = {
        transactions: filteredTransactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        refreshTransactions: fetchTransactions,
        timeFrame,
        setTimeFrame,
        lastUpdated,
    };

    const getSavingsRating = (rate) => {
        if (rate > 30) return "Excellent ✨";
        if (rate > 20) return "Good 👍";
        if (rate > 10) return "Fair 👌";
        return "Needs improvement 📈";
    };

    const topCategories = useMemo(
        () =>
            Object.entries(
                transactions
                    .filter((t) => t.type === "expense")
                    .reduce((acc, t) => {
                        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
                        return acc;
                    }, {})
            )
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5),
        [transactions]
    );

    const displayedTransactions = showAllTransactions
        ? transactions.slice(0, 10)
        : transactions.slice(0, 4);

    return (
        <div className={styles.layout.root}>
            <Navbar user={user} onLogout={onLogout} />
            <Sidebar
                user={user}
                isCollapsed={sidebarCollapsed}
                setIsCollapsed={setSidebarCollapsed}
            />
            <div className={styles.layout.mainContainer(sidebarCollapsed)}>
                <div className={styles.header.container}>
                    <h1 className={styles.header.title}>Dashboard</h1>
                    <p className={styles.header.subtitle}>Welcome back, {user?.name || "Guest"} 👋</p>
                </div>

                {/* Statistiques Cards */}
                <div className={styles.statCards.grid}>
                    <div className={`${styles.statCards.card} ${animations.hoverLift}`}>
                        <div className={styles.statCards.cardHeader}>
                            <div>
                                <p className={styles.statCards.cardTitle}>Total balance</p>
                                <p className={styles.statCards.cardValue}>
                                    ${stats.allTimeSavings.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                </p>
                            </div>
                            <div className={`${styles.statCards.iconContainer("teal")} ${animations.hoverScale}`}>
                                <DollarSign className={`${styles.statCards.icon("teal")}`} />
                            </div>
                        </div>
                        <p className={styles.statCards.cardFooter}>
                            <span className={`text-[#4CAF50] font-medium ${animations.pulse}`}>
                                +${stats.last30DaysSavings.toLocaleString()}
                            </span>{" "}
                            this month
                        </p>
                    </div>

                    <div className={`${styles.statCards.card} ${animations.hoverLift}`}>
                        <div className={styles.statCards.cardHeader}>
                            <div>
                                <p className={styles.statCards.cardTitle}>Monthly income</p>
                                <p className={styles.statCards.cardValue}>
                                    ${stats.last30DaysIncome.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                </p>
                            </div>
                            <div className={`${styles.statCards.iconContainer("green")} ${animations.hoverScale}`}>
                                <ArrowUp className={`${styles.statCards.icon("green")}`} />
                            </div>
                        </div>
                        <p className={styles.statCards.cardFooter}>
                            <span className={`text-[#4CAF50] font-medium`}>
                                {stats.incomeChange > 0 ? "+" : ""}{stats.incomeChange}%
                            </span>{" "}
                            from last month
                        </p>
                    </div>

                    <div className={`${styles.statCards.card} ${animations.hoverLift}`}>
                        <div className={styles.statCards.cardHeader}>
                            <div>
                                <p className={styles.statCards.cardTitle}>Monthly Expense</p>
                                <p className={styles.statCards.cardValue}>
                                    ${stats.last30DaysExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                </p>
                            </div>
                            <div className={`${styles.statCards.iconContainer("orange")} ${animations.hoverScale}`}>
                                <ArrowDown className={`${styles.statCards.icon("orange")}`} />
                            </div>
                        </div>
                        <p className={styles.statCards.cardFooter}>
                            <span className={`${stats.expenseChange > 0 ? 'text-[#FF6347]' : 'text-[#4CAF50]'} font-medium`}>
                                {stats.expenseChange > 0 ? "+" : ""}{stats.expenseChange}%
                            </span>{" "}
                            from last month
                        </p>
                    </div>

                    <div className={`${styles.statCards.card} ${animations.hoverLift}`}>
                        <div className={styles.statCards.cardHeader}>
                            <div>
                                <p className={styles.statCards.cardTitle}>Saving Rate</p>
                                <p className={styles.statCards.cardValue}>
                                    {stats.savingsRate}%
                                </p>
                            </div>
                            <div className={`${styles.statCards.iconContainer("blue")} ${animations.hoverScale}`}>
                                <PiggyBank className={`${styles.statCards.icon("blue")}`} />
                            </div>
                        </div>
                        <p className={`${styles.statCards.cardFooter} ${stats.savingsRate > 20 ? 'text-[#4CAF50]' : 'text-[#FBB931]'}`}>
                            {getSavingsRating(stats.savingsRate)}
                        </p>
                    </div>
                </div>

                {/* Grid principal */}
                <div className={styles.grid.main}>
                    <div className={styles.grid.leftColumn}>
                        <div className={`${styles.cards.base} ${animations.fadeInLeft}`}>
                            <div className={styles.cards.header}>
                                <h3 className={styles.cards.title}>
                                    <TrendingUp className='w-6 h-6 text-[#4CAF50]' />
                                    Financial overview
                                    <span className='text-sm text-[#F2EEE6]/50 font-normal'>
                                        ({timeFrameLabel})
                                    </span>
                                </h3>
                            </div>
                            <Outlet context={outletContext} />
                        </div>
                    </div>

                    <div className={styles.grid.rightColumn}>
                        {/* Recent Transactions Card */}
                        <div className={`${styles.cards.base} ${animations.fadeInRight}`}>
                            <div className={styles.transactions.cardHeader}>
                                <h3 className={styles.transactions.cardTitle}>
                                    <Clock className="w-6 h-6 text-[#FBB931]" />
                                    Recent Transactions
                                </h3>
                                <button 
                                    onClick={fetchTransactions} 
                                    disabled={loading}
                                    className={`${styles.transactions.refreshButton} ${animations.hoverScale}`}
                                >
                                    <RefreshCw className={`${styles.transactions.refreshIcon(loading)} ${loading ? animations.spin : ''}`} />
                                </button>
                            </div>

                            <div className={styles.transactions.dataStackingInfo}>
                                <Info className={styles.transactions.dataStackingIcon} />
                                <span>
                                    Transactions are stacked by date (newest first)
                                </span>
                            </div>

                            <div className={styles.transactions.listContainer}>
                                {displayedTransactions.map((transaction, index) => {
                                    const { id, type, category, date, amount, description } = transaction;
                                    return (
                                        <div 
                                            key={id} 
                                            className={`${styles.transactions.transactionItem} ${animations.fadeInUp}`}
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <div className='flex items-center gap-1 md:gap-4 lg:gap-3'>
                                                <div className={`p-2 rounded-lg ${styles.colors.transaction.bg(type)} ${animations.hoverScale}`}>
                                                    {CATEGORY_ICONS[category] || (
                                                        <DollarSign className={styles.transactions.icon} />
                                                    )}
                                                </div>
                                                <div className={styles.transactions.details}>
                                                    <p className={styles.transactions.description}>
                                                        {description || "Untitled"}
                                                    </p>
                                                    <p className={styles.transactions.meta}>
                                                        {new Date(date).toLocaleDateString()}
                                                        <span className='ml-2 capitalize'>
                                                            • {category}
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                            <span className={`${styles.colors.transaction.text(type)} font-semibold`}>
                                                {type === "income" ? "+" : "-"}${Number(amount).toLocaleString()}
                                            </span>
                                        </div>
                                    );
                                })}

                                {transactions.length === 0 ? (
                                    <div className={`${styles.transactions.emptyState} ${animations.fadeIn}`}>
                                        <div className={`${styles.transactions.emptyIconContainer} ${animations.bounce}`}>
                                            <Clock className={styles.transactions.emptyIcon} />
                                        </div>
                                        <p className={styles.transactions.emptyText}>
                                            No transactions to display
                                        </p>
                                    </div>
                                ) : (
                                    <div className={styles.transactions.viewAllContainer}>
                                        <button 
                                            onClick={() => setShowAllTransactions(!showAllTransactions)}
                                            className={`${styles.transactions.viewAllButton} ${animations.transitionColors}`}
                                        >
                                            {showAllTransactions ? (
                                                <>
                                                    <ChevronUp className='w-5 h-5' />
                                                    Show less
                                                </>
                                            ) : (
                                                <>
                                                    <ChevronDown className='w-5 h-5' />
                                                    Show all transactions ({transactions.length})
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Spending by category card */}
                        <div className={`${styles.cards.base} ${animations.fadeInLeft}`}>
                            <h3 className={styles.categories.title}>
                                <PieChart className={`${styles.categories.icon} text-[#FBB931]`} />
                                Spending by category
                            </h3>
                            <div className={styles.categories.list}>
                                {topCategories.map(([category, amount], index) => (
                                    <div 
                                        key={category} 
                                        className={`${styles.categories.categoryItem} ${animations.fadeInRight}`}
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className='flex items-center gap-3'>
                                            <div className={`${styles.categories.categoryIconContainer} ${animations.hoverScale}`}>
                                                {CATEGORY_ICONS[category] || (
                                                    <DollarSign className={styles.categories.categoryIcon} />
                                                )}
                                            </div>
                                            <span className={styles.categories.categoryName}>
                                                {category}
                                            </span>
                                        </div>
                                        <span className={styles.categories.categoryAmount}>
                                            ${amount.toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                                {topCategories.length === 0 && (
                                    <p className="text-center text-[#F2EEE6]/40 py-4">
                                        No expense data available
                                    </p>
                                )}
                            </div>

                            <div className={styles.categories.summaryContainer}>
                                <div className={styles.categories.summaryGrid}>
                                    <div className={`${styles.categories.summaryIncomeCard} ${animations.hoverLift}`}>
                                        <p className={styles.categories.summaryTitle}>
                                            Total income
                                        </p>
                                        <p className={styles.categories.summaryValue}>
                                            ${stats.allTimeIncome.toLocaleString()}
                                        </p>
                                    </div>
                                    <div className={`${styles.categories.summaryExpenseCard} ${animations.hoverLift}`}>
                                        <p className={styles.categories.summaryTitle}>
                                            Total expense
                                        </p>
                                        <p className={styles.categories.summaryValue}>
                                            ${stats.allTimeExpenses.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Layout;