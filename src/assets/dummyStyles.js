// ─── Palette ────────────────────────────────────────────────────────────────
// #222222  Main Dark Background
// #1F2A24  Cards
// #C2D8C4  Primary Accent (sage green)
// #F2EEE6  Light Text / Highlight
// #111111  Deep Dark (borders, deep shadows)
// 
// NOUVEAUTES :
// #EA6113 - Orange vif (accent chaud)
// #F88F22 - Orange moyen
// #FBB931 - Jaune orangé
// #FFE3B3 - Crème clair
// #4CAF50 - Vert personnalisé 1
// #66BB6A - Vert personnalisé 2
// #81C784 - Vert personnalisé 3
// #FF6347 - Rouge tomate

// ─── ANIMATIONS ────────────────────────────────────────────────────────────
export const animations = {
  // Animations de base
  fadeIn: "animate-fadeIn",
  fadeInUp: "animate-fadeInUp",
  fadeInDown: "animate-fadeInDown",
  fadeInLeft: "animate-fadeInLeft",
  fadeInRight: "animate-fadeInRight",
  slideIn: "animate-slideIn",
  slideUp: "animate-slideUp",
  scaleIn: "animate-scaleIn",
  bounce: "animate-bounce",
  pulse: "animate-pulse",
  spin: "animate-spin",
  shimmer: "animate-shimmer",
  
  // Animations de transition
  transitionAll: "transition-all duration-300 ease-in-out",
  transitionFast: "transition-all duration-150 ease-out",
  transitionSlow: "transition-all duration-500 ease-out",
  transitionTransform: "transition-transform duration-300 ease-in-out",
  transitionOpacity: "transition-opacity duration-300 ease-in-out",
  transitionColors: "transition-colors duration-200 ease-in-out",
  
  // Hover animations
  hoverScale: "hover:scale-105 transition-transform duration-200",
  hoverScaleLg: "hover:scale-110 transition-transform duration-200",
  hoverGlow: "hover:shadow-lg hover:shadow-[#4CAF50]/20 transition-all duration-300",
  hoverGlowExpense: "hover:shadow-lg hover:shadow-[#FF6347]/20 transition-all duration-300",
  hoverLift: "hover:-translate-y-1 transition-transform duration-200",
  hoverBright: "hover:brightness-110 transition-all duration-200",
  
  // Loading animations
  loadingPulse: "animate-pulse bg-gradient-to-r from-transparent via-[#C2D8C4]/20 to-transparent",
  skeleton: "animate-pulse bg-[#1F2A24] rounded-lg",
};

export const dashboardStyles = {
  // Layout styles
  container: `min-h-screen p-4 md:p-6 bg-[#222222] ${animations.fadeIn}`,
  
  // Header styles
  headerContainer: `bg-[#1F2A24] backdrop-blur-lg rounded-3xl p-6 mb-8 shadow-lg border border-[#4CAF50]/20 ${animations.slideUp} ${animations.hoverLift}`,
  headerContent: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8",
  headerTitle: "text-3xl md:text-4xl font-bold text-[#4CAF50]",
  headerSubtitle: `text-[#F2EEE6]/60 mt-2 ${animations.fadeInUp}`,
  
  // Button styles
  addButton: `flex items-center gap-2 bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] px-5 py-3 rounded-xl transition-all shadow hover:shadow-md font-medium ${animations.hoverScale}`,
  addButtonExpense: `flex items-center gap-2 bg-[#FF6347] hover:bg-[#EA6113] text-[#F2EEE6] px-5 py-3 rounded-xl transition-all shadow hover:shadow-md font-medium ${animations.hoverScale}`,
  
  // Time frame selector styles
  timeFrameContainer: "flex justify-end mt-4",
  timeFrameWrapper: "flex gap-0 bg-[#111111] p-1 -mx-5 rounded-xl border border-[#4CAF50]/20",
  timeFrameButton: (isActive) => 
    `px-2.5 py-2 text-sm rounded-lg transition-all ${animations.transitionFast} ${
      isActive 
        ? "bg-[#4CAF50] text-[#111111] font-semibold" 
        : "text-[#F2EEE6]/60 hover:bg-[#1F2A24] hover:text-[#F2EEE6]"
    }`,
  
  // Summary cards grid
  summaryGrid: "grid grid-cols-1 lg:-mx-3 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5 mb-8",
  
  // Financial card styles
  balanceBadge: `bg-[#1F2A24] text-[#4CAF50] border border-[#4CAF50]/30 px-2 py-1 rounded-lg text-xs ${animations.pulse}`,
  expenseBadge: `bg-[#2a1f1a] text-[#FF6347] border border-[#FF6347]/30 px-1 py-1 rounded-lg text-xs ${animations.pulse}`,
  
  // Gauge container styles
  gaugeGrid: "grid grid-cols-1 -mx-5 xl:-mx-5 md:grid-cols-3 md:gap-13 lg:gap-3 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8",
  
  // Pie chart container styles
  pieChartContainer: `hidden md:block bg-[#1F2A24] lg:-mx-5.5 md:-mx-4 lg:p-1 xl:-mx-3 rounded-xl p-5 shadow-sm border border-[#4CAF50]/15 relative overflow-hidden mb-8 ${animations.fadeInRight}`,
  pieChartHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3",
  pieChartTitle: `text-xl lg:pt-3 xl:pl-3 font-bold text-[#F2EEE6] mb-5 flex items-center gap-3 ${animations.slideIn}`,
  pieChartSubtitle: "text-sm lg:text-center xl:text-start xl:pl-3 text-[#F2EEE6]/50 mb-3",
  pieChartHeight: "h-[360px] xl:h-80",
  
  // Pie chart tooltip styles
  tooltipContent: {
    backgroundColor: "rgba(31, 42, 36, 0.97)",
    border: "1px solid rgba(76, 175, 80, 0.25)",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 20px rgba(17, 17, 17, 0.5)",
    padding: "12px",
  },
  tooltipItem: { fontWeight: 400, color: "#F2EEE6" },
  
  // Legend styles
  legendWrapper: { paddingTop: 8 },
  legendText: "text-sm font-medium text-[#F2EEE6]/70",
  
  // Income/Expense lists grid
  listsGrid: "grid grid-cols-1 gap-6",
  
  // List container styles
  listContainer: `bg-[#1F2A24] rounded-2xl lg:p-5 md:p-6 -mx-8 md:-mx-3 shadow-sm border border-[#4CAF50]/15 ${animations.fadeInLeft}`,
  listContainerExpense: `bg-[#2a1f1a] rounded-2xl lg:p-5 md:p-6 -mx-8 md:-mx-3 shadow-sm border border-[#FF6347]/15 ${animations.fadeInRight}`,
  listHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3",
  listTitle: `text-xl font-bold text-[#F2EEE6] md:mt-3 mt-3 flex items-center gap-3 ${animations.slideIn}`,
  listSubtitle: "text-sm text-[#F2EEE6]/50 font-normal",
  
  // Record count badges
  incomeCountBadge: "text-sm bg-[#1F2A24] border border-[#4CAF50]/30 px-2 mx-2 text-[#4CAF50] md:mx-2 md:mt-2 py-1 rounded-full",
  expenseCountBadge: "text-sm bg-[#2a1f1a] border border-[#FF6347]/30 text-[#FF6347] px-2 mx-2 md:mx-2 md:mt-2 py-1 rounded-full",
  
  // Transaction item styles
  transactionList: "space-y-3",
  incomeTransactionItem: `flex items-center px-2 mx-2 my-2 md:p-4 md:mx-2 lg:px-3 justify-between p-3 bg-[#1F2A24] border border-[#4CAF50]/10 rounded-lg hover:border-[#4CAF50]/30 ${animations.transitionAll} ${animations.hoverLift}`,
  expenseTransactionItem: `flex items-center justify-between mx-1 p-3 lg:p-3 md:p-4 md:mx-2 bg-[#2a1f1a] border border-[#FF6347]/10 rounded-lg hover:border-[#FF6347]/30 ${animations.transitionAll} ${animations.hoverLift}`,
  
  // Transaction icon container
  incomeIconContainer: `p-2 bg-[#4CAF50]/15 rounded-lg ${animations.hoverScale}`,
  expenseIconContainer: `p-2 bg-[#FF6347]/15 rounded-lg ${animations.hoverScale}`,
  
  // Transaction content
  transactionContent: "flex items-center lg:gap-3 md:gap-3 gap-1",
  transactionDescription: "font-medium text-[#F2EEE6]",
  transactionCategory: "text-sm text-[#F2EEE6]/50",
  transactionAmount: "text-right",
  incomeAmount: "font-bold text-[#4CAF50]",
  expenseAmount: "font-bold text-[#FF6347]",
  transactionDate: "text-sm text-[#F2EEE6]/50",
  
  // Empty state styles
  emptyState: `text-center py-8 ${animations.fadeIn}`,
  emptyIconContainer: (color) => `w-16 h-16 mx-auto mb-4 rounded-full ${color} flex items-center justify-center ${animations.bounce}`,
  emptyText: "text-[#F2EEE6]/60 font-medium",
  
  // View all button styles
  viewAllContainer: "pt-4 border-t border-[#4CAF50]/15",
  viewAllButton: `w-full flex items-center justify-center gap-2 py-3 text-[#4CAF50] font-medium hover:bg-[#4CAF50]/10 rounded-xl ${animations.transitionColors}`,
  viewAllButtonExpense: `w-full flex items-center justify-center gap-2 py-3 text-[#FF6347] font-medium hover:bg-[#FF6347]/10 rounded-xl ${animations.transitionColors}`,
  
  // Icon container styles
  iconContainer: (color) => `p-2 ${color} rounded-lg`,
  
  // Specific icon colors
  walletIconContainer: `p-2 bg-[#4CAF50]/15 rounded-lg ${animations.hoverScale}`,
  arrowDownIconContainer: `p-2 bg-[#FF6347]/15 rounded-lg ${animations.hoverScale}`,
  piggyBankIconContainer: `p-2 bg-[#81C784]/15 rounded-lg ${animations.hoverScale}`,
  
  // Nouveaux styles pour les tendances financières
  trendCard: `bg-[#1F2A24] rounded-xl p-4 border border-[#4CAF50]/15 ${animations.hoverLift}`,
  trendUp: `text-[#4CAF50] ${animations.pulse}`,
  trendDown: `text-[#FF6347] ${animations.pulse}`,
  trendNeutral: "text-[#FBB931]",
  
  // Styles pour les graphiques et jauges
  gaugeIncome: "text-[#4CAF50]",
  gaugeExpense: "text-[#FF6347]",
  gaugeSavings: "text-[#81C784]",
  
  // Badges et tags
  warmBadge: `bg-[#EA6113]/20 text-[#EA6113] border border-[#EA6113]/30 ${animations.hoverScale}`,
  warmBadgeLight: `bg-[#F88F22]/20 text-[#F88F22] border border-[#F88F22]/30 ${animations.hoverScale}`,
  warmBadgeLighter: `bg-[#FBB931]/20 text-[#FBB931] border border-[#FBB931]/30 ${animations.hoverScale}`,
  creamBadge: `bg-[#FFE3B3]/10 text-[#FFE3B3] border border-[#FFE3B3]/20 ${animations.hoverScale}`,
  
  // Styles pour les pourcentages et métriques
  metricPositive: "text-[#4CAF50] font-semibold",
  metricNegative: "text-[#FF6347] font-semibold",
  metricNeutral: "text-[#FBB931] font-semibold",
  
  // Styles pour les filtres
  filterContainer: "flex gap-2 flex-wrap mb-4",
  filterButton: (isActive) => 
    `px-3 py-1.5 rounded-lg text-sm transition-all ${animations.transitionFast} ${
      isActive 
        ? "bg-[#4CAF50] text-[#111111] font-medium" 
        : "bg-[#1F2A24] text-[#F2EEE6]/70 hover:bg-[#4CAF50]/20"
    }`,
  filterButtonExpense: (isActive) => 
    `px-3 py-1.5 rounded-lg text-sm transition-all ${animations.transitionFast} ${
      isActive 
        ? "bg-[#FF6347] text-[#F2EEE6] font-medium" 
        : "bg-[#2a1f1a] text-[#F2EEE6]/70 hover:bg-[#FF6347]/20"
    }`,
  
  // Styles pour les animations et transitions
  hoverScale: animations.hoverScale,
  hoverGlow: animations.hoverGlow,
  hoverGlowExpense: animations.hoverGlowExpense,
  
  // Styles pour le loading et skeletons
  skeleton: animations.skeleton,
  skeletonText: `h-4 bg-[#1F2A24] rounded ${animations.loadingPulse}`,
  
  // Styles pour les modals
  modalOverlay: `fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 ${animations.fadeIn}`,
  modalContent: `bg-[#1F2A24] rounded-2xl p-6 max-w-md w-full mx-4 border border-[#4CAF50]/20 ${animations.scaleIn}`,
  modalTitle: "text-xl font-bold text-[#4CAF50] mb-4",
  
  // Styles pour les notifications
  notificationSuccess: `bg-[#4CAF50]/20 border border-[#4CAF50]/40 text-[#4CAF50] rounded-lg p-3 ${animations.slideIn}`,
  notificationError: `bg-[#FF6347]/20 border border-[#FF6347]/40 text-[#FF6347] rounded-lg p-3 ${animations.slideIn}`,
  notificationWarning: `bg-[#FBB931]/20 border border-[#FBB931]/40 text-[#FBB931] rounded-lg p-3 ${animations.slideIn}`,
  
  // Progress bar styles
  progressBarBg: "bg-[#1F2A24] rounded-full h-2",
  progressBarFill: (percentage) => `bg-[#4CAF50] rounded-full h-2 transition-all duration-500 ease-out`,
  progressBarFillExpense: (percentage) => `bg-[#FF6347] rounded-full h-2 transition-all duration-500 ease-out`,
};

// Additional styles for financial trends
export const financialTrendsStyles = {
  // Section container
  container: `bg-[#1F2A24] rounded-2xl p-6 border border-[#4CAF50]/15 mb-6 ${animations.fadeInUp}`,
  title: `text-lg font-bold text-[#F2EEE6] mb-4 flex items-center gap-2 ${animations.slideIn}`,
  
  // Metrics grid
  metricsGrid: "grid grid-cols-2 md:grid-cols-4 gap-4",
  metricCard: `bg-[#222222] rounded-xl p-4 border border-[#4CAF50]/10 ${animations.hoverLift}`,
  metricLabel: "text-sm text-[#F2EEE6]/50 mb-1",
  metricValue: "text-2xl font-bold text-[#F2EEE6]",
  metricChange: "text-sm mt-1",
  
  // Chart colors for trends
  chartColors: {
    income: '#4CAF50',
    expense: '#FF6347',
    savings: '#81C784',
    forecast: '#FBB931',
    warm: '#EA6113',
    warmLight: '#F88F22',
    cream: '#FFE3B3'
  },
  
  // Axis styles
  axisLabel: "text-[#F2EEE6]/50 text-sm",
  axisLine: "stroke-[#4CAF50]/30",
  gridLine: "stroke-[#4CAF50]/10 stroke-dasharray-4",
  
  // Tooltip styles for trends
  trendTooltip: {
    backgroundColor: "rgba(31, 42, 36, 0.95)",
    border: "1px solid rgba(76, 175, 80, 0.3)",
    borderRadius: "0.5rem",
    padding: "8px 12px",
    color: "#F2EEE6"
  }
};

export const trendStyles = {
  positive: "text-[#4CAF50]",
  negative: "text-[#FF6347]",
  positiveRate: "bg-[#1F2A24] text-[#4CAF50] border border-[#4CAF50]/20",
  negativeRate: "bg-[#2a1a1a] text-[#FF6347] border border-[#FF6347]/20",
};

// Chart specific styles
export const chartStyles = {
  pieChart: "lg:-px-5 lg:text-xs xl:text-xl",
};

export const incomeStyles = {
  // Layout
  wrapper: `space-y-4 md:space-y-6 p-3 md:p-4 max-w-7xl mx-auto ${animations.fadeIn}`,
  headerContainer: `bg-[#1F2A24] rounded-lg md:rounded-xl p-4 -mx-7 lg:-mx-7 overflow-x-hidden md:p-6 mb-6 md:mb-8 shadow border border-[#4CAF50]/15 ${animations.slideUp}`,
  header: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6",
  headerTitle: "text-xl md:text-2xl lg:text-3xl font-bold text-[#F2EEE6]",
  headerSubtitle: "text-[#F2EEE6]/55 mt-1 text-sm md:text-base",
  addButton: `flex items-center gap-2 bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl transition-all shadow-md hover:shadow-lg font-medium text-sm md:text-base ${animations.hoverScale}`,
  
  // Summary Cards
  summaryGrid: "grid grid-cols-1 -mx-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5",
  
  // Chart
  chartContainer: `hidden md:block -mx-7 bg-[#1F2A24] rounded-xl p-6 shadow-sm border border-[#4CAF50]/15 ${animations.fadeInRight}`,
  chartTitle: `text-lg md:text-xl font-bold text-[#F2EEE6] mb-4 md:mb-5 flex items-center gap-2 md:gap-3 ${animations.slideIn}`,
  
  // Transaction List
  listContainer: `bg-[#1F2A24] rounded-xl -mx-7 md:rounded-2xl p-4 md:p-6 shadow-sm border border-[#4CAF50]/15 relative overflow-hidden ${animations.fadeInLeft}`,
  sectionTitle: `text-lg md:text-xl font-bold text-[#F2EEE6] mb-4 md:mb-5 flex items-center gap-2 md:gap-3 ${animations.slideIn}`,
  
  // Filter Section
  filterContainer: "flex flex-col sm:flex-row gap-2 md:gap-3 w-full sm:w-auto",
  filterSelect: `appearance-none bg-[#222222] border border-[#4CAF50]/25 text-[#F2EEE6] rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/50 focus:border-[#4CAF50]/50 w-full ${animations.transitionAll}`,
  exportButton: `flex items-center justify-center gap-1 bg-[#222222] border border-[#4CAF50]/25 hover:bg-[#1F2A24] text-[#F2EEE6]/80 px-3 py-2 rounded-lg transition-all text-sm hover:shadow-md w-full sm:w-auto ${animations.hoverScale}`,
  
  // Transaction Items
  transactionList: "space-y-3 -mx-3 lg:-mx-0 md:-mx-0",
  viewAllButton: `mt-4 w-full text-center py-3 text-[#4CAF50] font-medium hover:bg-[#4CAF50]/10 rounded-xl transition-colors flex items-center justify-center gap-2 ${animations.transitionColors}`,
  
  // Empty State
  emptyStateContainer: `text-center py-6 md:py-8 ${animations.fadeIn}`,
  emptyStateIcon: `w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 rounded-full bg-[#4CAF50]/10 flex items-center justify-center ${animations.bounce}`,
  emptyStateText: "text-[#F2EEE6]/60 font-medium text-sm md:text-base",
  emptyStateSubtext: "text-xs md:text-sm text-[#F2EEE6]/40 mt-1 md:mt-2",
  emptyStateButton: `mt-3 md:mt-4 flex items-center gap-2 bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] px-3 py-2 md:px-4 md:py-2.5 rounded-lg md:rounded-xl transition-all shadow-md hover:shadow-lg mx-auto text-sm md:text-base ${animations.hoverScale}`,
  
  // Time Frame Selector Container
  timeFrameContainer: "flex px-10 -mx-14 justify-center lg:-mx-0 md:-mx-0 lg:justify-end md:justify-end mt-4",

  // Chart header container
  chartHeaderContainer: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",
  
  // Chart height
  chartHeight: "h-64 md:h-80",
  
  // Chart tooltip styles
  tooltipContent: {
    backgroundColor: "rgba(31, 42, 36, 0.97)",
    border: "1px solid rgba(76, 175, 80, 0.25)",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 20px rgba(17, 17, 17, 0.5)",
    padding: "12px",
    backdropFilter: "blur(4px)",
  },
  
  // Icon container styles for summary cards
  iconGreen: `p-2 bg-[#4CAF50]/15 rounded-lg ${animations.hoverScale}`,
  iconBlue: `p-2 bg-[#81C784]/15 rounded-lg ${animations.hoverScale}`,
  iconPurple: "p-2 bg-[#b8a8c4]/15 rounded-lg",
  
  // Icon text colors
  textGreen: "text-[#4CAF50]",
  textBlue: "text-[#81C784]",
  textPurple: "text-[#b8a8c4]",
  
  // Filter icon positioning
  filterIcon: "absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 text-[#F2EEE6]/40 pointer-events-none",
  
  // FinancialCard border colors
  borderGreen: "border-l-4 border-[#4CAF50]",
  borderBlue: "border-l-4 border-[#81C784]",
  borderPurple: "border-l-4 border-[#b8a8c4]",
};

export const expensePageStyles = {
  // Main container
  container: `space-y-6 max-w-7xl ${animations.fadeIn}`,
  
  // Header card
  headerCard: `bg-[#1F2A24] rounded-xl p-4 lg:-mx-0 -mx-3.5 overflow-x-hidden mb-8 shadow border border-[#FF6347]/15 ${animations.slideUp}`,
  headerContainer: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-6",
  headerTitle: "text-2xl md:text-3xl font-bold text-[#F2EEE6]",
  headerSubtitle: "text-[#F2EEE6]/55 mt-1",
  addButton: `flex items-center gap-2 bg-[#FF6347] hover:bg-[#EA6113] text-[#F2EEE6] px-4 py-3 rounded-xl transition-all shadow-md hover:shadow-lg font-medium ${animations.hoverScale}`,
  
  // Financial cards grid
  cardsGrid: "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5",
  
  // Chart container
  chartContainer: `hidden md:block bg-[#1F2A24] rounded-xl p-4 -mx-7 lg:-mx-0 shadow-sm border border-[#FF6347]/15 ${animations.fadeInRight}`,
  chartHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5",
  chartTitle: `text-xl font-bold text-[#F2EEE6] mb-5 flex items-center gap-3 ${animations.slideIn}`,
  exportButton: `flex items-center gap-1 bg-[#222222] border border-[#4CAF50]/20 hover:bg-[#1F2A24] text-[#F2EEE6]/70 px-4 py-2 rounded-lg transition-all text-sm hover:shadow-md ${animations.hoverScale}`,
  chart: "h-80",
  
  // Transactions container
  transactionsContainer: `bg-[#1F2A24] rounded-2xl p-5 -mx-4 lg:-mx-0 md:-mx-5 shadow-sm border border-[#FF6347]/15 relative overflow-hidden ${animations.fadeInLeft}`,
  transactionsHeader: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 md:gap-4 mb-4 md:mb-5",
  transactionsTitle: `text-lg md:text-xl font-bold text-[#F2EEE6] mb-4 md:mb-5 flex items-center gap-2 md:gap-3 ${animations.slideIn}`,
  filterSelect: `appearance-none bg-[#222222] border border-[#4CAF50]/25 text-[#F2EEE6] rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6347]/50 focus:border-[#FF6347]/50 w-full ${animations.transitionAll}`,
  
  // Transaction items
  transactionsList: "space-y-3 -mx-2 lg:-mx-0 md:-mx-0",
  viewAllButton: `mt-4 w-full text-center py-3 text-[#FF6347] font-medium hover:bg-[#FF6347]/10 rounded-xl transition-colors flex items-center justify-center gap-2 ${animations.transitionColors}`,
  emptyState: `text-center py-8 ${animations.fadeIn}`,
  emptyStateIcon: `w-16 h-16 mx-auto mb-4 rounded-full bg-[#FF6347]/10 flex items-center justify-center ${animations.bounce}`,
  emptyStateText: "text-[#F2EEE6]/60 font-medium",
  emptyStateSubtext: "text-sm text-[#F2EEE6]/40 mt-2",
  
  // Icons
  iconOrange: `p-2 bg-[#FF6347]/15 rounded-lg ${animations.hoverScale}`,
  iconAmber: `p-2 bg-[#EA6113]/15 rounded-lg ${animations.hoverScale}`,
  iconYellow: `p-2 bg-[#FBB931]/15 rounded-lg ${animations.hoverScale}`,
  textOrange: "text-[#FF6347]",
  textAmber: "text-[#EA6113]",
  textYellow: "text-[#FBB931]",
  
  // Borders
  borderOrange: "border-l-4 border-[#FF6347]",
  borderAmber: "border-l-4 border-[#EA6113]",
  borderYellow: "border-l-4 border-[#FBB931]",

  // Chart tooltip styles
  tooltipContent: {
    backgroundColor: "rgba(31, 42, 36, 0.97)",
    border: "1px solid rgba(255, 99, 71, 0.3)",
    borderRadius: "0.75rem",
    boxShadow: "0 4px 20px rgba(17, 17, 17, 0.5)",
    padding: "12px",
    backdropFilter: "blur(4px)",
  },
  
  // Chart height style
  chartHeight: "h-80",
  
  // Export button for chart header
  chartExportButton: `flex items-center gap-1 bg-[#222222] border border-[#4CAF50]/20 hover:bg-[#1F2A24] text-[#F2EEE6]/70 px-4 py-2 rounded-lg transition-all text-sm hover:shadow-md ${animations.hoverScale}`,
  
  // Timeframe positioning
  timeframePositioning: "flex px-10 -mx-14 justify-center lg:-mx-0 md:-mx-0 lg:justify-end md:justify-end mt-4",
  
  // Transaction item specific styles
  transactionItemContainer: `flex items-center justify-between p-3 -mx-2 hover:bg-[#FF6347]/8 rounded-xl transition-all duration-300 border border-[#4CAF50]/10 cursor-pointer mb-3 group ${animations.hoverLift}`,
  transactionAmount: "font-bold",
  transactionIcon: `lg:p-3 md:p-3 p-1 rounded-lg ${animations.hoverScale}`,
};

export const profileStyles = {
  // Container styles
  container: "max-w-4xl mx-auto py-8 px-4",
  mainContainer: `bg-[#1F2A24] -mx-7 rounded-2xl shadow-sm overflow-hidden border border-[#4CAF50]/15 ${animations.fadeInUp}`,
  
  // Header styles
  header: "bg-gradient-to-r from-[#1F2A24] to-[#2a3a2e] p-8 text-center border-b border-[#4CAF50]/20",
  avatar: `w-24 h-24 mx-auto rounded-full bg-[#4CAF50]/20 flex items-center justify-center mb-4 ${animations.pulse}`,
  userName: "text-2xl font-bold text-[#F2EEE6]",
  userEmail: "text-[#4CAF50]/70 mt-2",
  
  // Content styles
  content: "p-8 -mx-6.5",
  grid: "grid grid-cols-1 md:grid-cols-2 gap-8",
  
  // Card styles
  card: `bg-[#222222] rounded-xl p-6 border border-[#4CAF50]/10 ${animations.hoverLift}`,
  cardTitle: `text-xl font-semibold pb-3 text-[#F2EEE6] flex items-center ${animations.slideIn}`,
  icon: "w-5 h-5 mr-2 text-[#4CAF50]",
  
  // Form styles
  label: "text-sm text-[#F2EEE6]/50 block mb-1",
  input: `w-full px-4 py-2 bg-[#111111] border border-[#4CAF50]/20 text-[#F2EEE6] rounded-lg focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  inputWithError: `w-full px-4 py-2 bg-[#111111] border rounded-lg text-[#F2EEE6] focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  
  // Button styles
  buttonPrimary: `flex-1 bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] py-2.5 rounded-xl font-medium shadow-md ${animations.hoverScale}`,
  buttonSecondary: `flex-1 py-2.5 border border-[#4CAF50]/30 text-[#F2EEE6]/70 rounded-xl font-medium hover:bg-[#4CAF50]/10 ${animations.transitionColors}`,
  editButton: `text-[#4CAF50] hover:text-[#66BB6A] font-medium text-sm ${animations.transitionColors}`,
  changeButton: `text-[#4CAF50] hover:text-[#66BB6A] font-medium lg:text-sm ${animations.transitionColors}`,
  
  // Security item
  securityItem: `flex items-center justify-between p-4 bg-[#111111] rounded-xl border border-[#4CAF50]/10 ${animations.hoverLift}`,
  securityText: "font-medium lg:text-sm text-[#F2EEE6]/50",
  
  // Modal styles
  modalContent: `bg-[#1F2A24] rounded-2xl p-6 lg:px-28 w-full max-w-md border border-[#4CAF50]/20 ${animations.scaleIn}`,
  modalHeader: "flex justify-between lg:whitespace-nowrap lg:space-x-20 mb-6",
  modalTitle: "text-xl font-bold lg:pl-10 text-[#F2EEE6]",
  
  // Password input
  passwordLabel: "block text-sm font-medium text-[#F2EEE6]/60 mb-1",
  passwordContainer: "relative",
  passwordToggle: "absolute inset-y-0 right-0 pr-3 flex items-center text-[#F2EEE6]/40 hover:text-[#F2EEE6]/70",
  
  // Error text
  errorText: "mt-1 text-sm text-[#FF6347]"
};

export const modalStyles = {
  // Modal container
  overlay: `fixed inset-0 bg-[#111111]/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 ${animations.fadeIn}`,
  modalContainer: `bg-[#1F2A24] rounded-2xl p-6 max-w-md w-full shadow-2xl border border-[#4CAF50]/20 ${animations.scaleIn}`,
  
  // Header
  modalHeader: "flex justify-between items-center mb-4",
  modalTitle: "text-xl font-bold text-[#F2EEE6]",
  closeButton: `text-[#F2EEE6]/50 hover:text-[#F2EEE6] ${animations.transitionColors}`,
  
  // Form elements
  form: "space-y-4",
  label: "block text-sm font-medium text-[#F2EEE6]/60 mb-1",
  input: (ringColor) => `w-full border border-[#4CAF50]/20 bg-[#111111] text-[#F2EEE6] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ${ringColor} ${animations.transitionAll}`,
  
  // Type buttons
  typeButtonContainer: "flex gap-4",
  typeButton: (isSelected, color) => 
    `flex-1 py-2 rounded-lg font-medium ${animations.transitionAll} ${
      isSelected 
        ? `${color} shadow-md ${animations.hoverScale}` 
        : 'bg-[#111111] text-[#F2EEE6]/60 hover:bg-[#222222]'
    }`,
  
  // Submit button
  submitButton: (color) => `w-full text-[#F2EEE6] py-3 rounded-lg font-medium mt-4 shadow-md hover:shadow-lg transition-all ${color} ${animations.hoverScale}`,
  
  // Color classes
  colorClasses: {
    teal: {
      button: "bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111]",
      ring: "focus:ring-[#4CAF50]/50",
      typeButtonSelected: "bg-[#4CAF50] text-[#111111]",
    },
    orange: {
      button: "bg-[#FF6347] hover:bg-[#EA6113] text-[#F2EEE6]",
      ring: "focus:ring-[#FF6347]/50",
      typeButtonSelected: "bg-[#FF6347] text-[#F2EEE6]",
    },
  },
};

export const loginStyles = {
  // Page container
  pageContainer: `min-h-screen flex items-center justify-center p-4 bg-[#222222] ${animations.fadeIn}`,
  
  // Card container
  cardContainer: `w-full max-w-md bg-[#1F2A24] rounded-2xl shadow-xl overflow-hidden border border-[#4CAF50]/15 ${animations.scaleIn}`,
  
  // Header styles
  header: "bg-gradient-to-r from-[#1F2A24] to-[#2a3a2e] p-6 text-center border-b border-[#4CAF50]/20",
  avatar: `w-20 h-20 mx-auto rounded-full bg-[#4CAF50]/15 flex items-center justify-center mb-4 ${animations.pulse}`,
  headerTitle: "text-2xl font-bold text-[#F2EEE6]",
  headerSubtitle: "text-[#4CAF50]/70 mt-2",
  
  // Form container
  formContainer: "p-8",
  
  // Error message
  errorContainer: `mb-6 p-3 bg-[#2a1a1a] text-[#FF6347] border border-[#FF6347]/20 rounded-lg flex items-center ${animations.shimmer}`,
  errorIcon: `w-6 h-6 rounded-full bg-[#FF6347]/15 flex items-center justify-center mr-3 ${animations.pulse}`,
  errorText: "break-words",
  
  // Form elements
  label: "block text-sm font-medium text-[#F2EEE6]/60 mb-2",
  inputContainer: "relative",
  inputIcon: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#F2EEE6]/30",
  input: `w-full pl-10 pr-4 py-3 bg-[#111111] border border-[#4CAF50]/20 text-[#F2EEE6] placeholder-[#F2EEE6]/25 rounded-xl focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  passwordInput: `w-full pl-10 pr-10 py-3 bg-[#111111] border border-[#4CAF50]/20 text-[#F2EEE6] placeholder-[#F2EEE6]/25 rounded-xl focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  passwordToggle: "absolute inset-y-0 right-0 pr-3 flex items-center text-[#F2EEE6]/40 hover:text-[#F2EEE6]/70",
  
  // Checkbox
  checkboxContainer: "mb-6 flex items-center",
  checkbox: `w-4 h-4 text-[#4CAF50] border-[#4CAF50]/30 rounded focus:ring-[#4CAF50]/50 bg-[#111111] ${animations.transitionAll}`,
  checkboxLabel: "ml-2 block text-sm text-[#F2EEE6]/60",
  
  // Button
  button: `w-full bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center ${animations.hoverScale}`,
  buttonDisabled: "opacity-50 cursor-not-allowed",
  
  // Sign up link
  signUpContainer: "mt-8 text-center",
  signUpText: "text-[#F2EEE6]/50",
  signUpLink: `font-medium text-[#4CAF50] hover:text-[#66BB6A] hover:underline ${animations.transitionColors}`,
  
  // Spinner for loading state
  spinner: "animate-spin -ml-1 mr-3 h-5 w-5 text-[#111111]"
};

export const signupStyles = {
  // Page container
  pageContainer: `min-h-screen flex items-center justify-center p-4 bg-[#222222] ${animations.fadeIn}`,
  
  // Card container
  cardContainer: `w-full max-w-md bg-[#1F2A24] rounded-2xl shadow-xl overflow-hidden border border-[#4CAF50]/15 ${animations.scaleIn}`,
  
  // Header styles
  header: "bg-gradient-to-r from-[#1F2A24] to-[#2a3a2e] p-6 text-center relative border-b border-[#4CAF50]/20",
  avatar: `w-20 h-20 mx-auto rounded-full bg-[#4CAF50]/15 flex items-center justify-center mb-4 ${animations.pulse}`,
  headerTitle: "text-2xl font-bold text-[#F2EEE6]",
  headerSubtitle: "text-[#4CAF50]/70 mt-2",
  backButton: `absolute top-4 left-4 p-2 text-[#F2EEE6]/60 rounded-full hover:bg-[#4CAF50]/15 transition-colors ${animations.hoverScale}`,
  
  // Form container
  formContainer: "p-8",
  
  // Error messages
  apiError: "mb-4 text-center text-sm text-[#FF6347]",
  fieldError: "mt-1 text-sm text-[#FF6347]",
  
  // Form elements
  label: "block text-sm font-medium text-[#F2EEE6]/60 mb-2",
  inputContainer: "relative",
  inputIcon: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#F2EEE6]/30",
  input: `w-full pl-10 pr-4 py-3 bg-[#111111] border border-[#4CAF50]/20 text-[#F2EEE6] placeholder-[#F2EEE6]/25 rounded-xl focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  passwordInput: `w-full pl-10 pr-10 py-3 bg-[#111111] border border-[#4CAF50]/20 text-[#F2EEE6] placeholder-[#F2EEE6]/25 rounded-xl focus:ring-2 focus:ring-[#4CAF50]/40 focus:border-[#4CAF50]/50 ${animations.transitionAll}`,
  passwordToggle: "absolute inset-y-0 right-0 pr-3 flex items-center text-[#F2EEE6]/40 hover:text-[#F2EEE6]/70",
  
  // Checkbox
  checkboxContainer: "mb-6 flex items-center",
  checkbox: `w-4 h-4 text-[#4CAF50] border-[#4CAF50]/30 rounded focus:ring-[#4CAF50]/50 bg-[#111111] ${animations.transitionAll}`,
  checkboxLabel: "ml-2 block text-sm text-[#F2EEE6]/60",
  
  // Button
  button: `w-full bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111] py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center ${animations.hoverScale}`,
  buttonDisabled: "opacity-50 cursor-not-allowed",
  
  // Sign in link
  signInContainer: "mt-8 text-center",
  signInText: "text-[#F2EEE6]/50",
  signInLink: `font-medium text-[#4CAF50] hover:text-[#66BB6A] hover:underline ${animations.transitionColors}`,
  
  // Spinner for loading state
  spinner: "animate-spin -ml-1 mr-3 h-5 w-5 text-[#111111]"
};

export const transactionItemStyles = {
  // Container styles
  container: (isEditing, classes) => 
    `flex flex-col md:flex-row items-stretch justify-between gap-3 p-4 rounded-xl border border-[#4CAF50]/10 mb-3 last:mb-0 ${isEditing ? classes.bg : "hover:bg-[#4CAF50]/5"} ${animations.transitionAll} ${animations.hoverLift}`,
  
  // Layout styles
  mainContainer: "flex items-center gap-3 flex-1 min-w-0",
  actionsContainer: "flex items-center justify-between gap-3 mt-2 md:mt-0",
  amountContainer: "min-w-[100px] flex-shrink-0 flex justify-end",
  buttonsContainer: "flex gap-1 flex-shrink-0",
  
  // Icon styles
  iconContainer: (iconClass, classes) => `${iconClass} ${classes.iconBg} ${animations.hoverScale}`,
  
  // Content styles
  contentContainer: "min-w-0 flex-1",
  description: "font-medium text-[#F2EEE6] truncate",
  details: "text-xs text-[#F2EEE6]/45 mt-1 truncate",
  
  // Input styles
  input: (hasError, classes) => 
    `w-full bg-[#111111] text-[#F2EEE6] rounded-lg px-3 py-2 focus:outline-none focus:ring-1 ${hasError ? "border-[#FF6347] ring-[#FF6347]" : `${classes.border} ${classes.ring}`} ${animations.transitionAll}`,
  amountInput: (hasError, classes) => 
    `w-full max-w-[120px] bg-[#111111] text-[#F2EEE6] rounded-lg px-3 py-2 focus:outline-none focus:ring-1 ${hasError ? "border-[#FF6347] ring-[#FF6347]" : `${classes.border} ${classes.ring}`} ${animations.transitionAll}`,
  
  // Error styles
  errorText: "text-xs text-[#FF6347] mt-1",
  
  // Amount display
  amountText: (amountClass, classes) => `${amountClass} ${classes.text}`,
  
  // Button styles
  saveButton: (classes) => `p-2 ${classes.button} rounded-lg ${animations.hoverScale}`,
  cancelButton: `p-2 bg-[#333333] text-[#F2EEE6]/60 rounded-lg hover:bg-[#444444] ${animations.transitionColors}`,
  editButton: (classes) => `p-2 ${classes.text} rounded-lg hover:${classes.bg} ${animations.transitionColors}`,
  deleteButton: (classes) => `p-2 ${classes.text} rounded-lg hover:${classes.bg} ${animations.transitionColors}`
};

export const sidebarStyles = {
  // Layout and container styles
  sidebarContainer: {
    base: "hidden lg:flex flex-col pt-3 fixed top-16 bottom-0 z-30"
  },
  
  sidebarInner: {
    base: `bg-[#1F2A24] border-r border-[#4CAF50]/15 shadow-md h-full flex flex-col ${animations.transitionAll}`
  },
  
  // User profile section
  userProfileContainer: {
    base: "p-4 border-b pt-20 md:pt-5 lg:pt-5 xl:pt-5 border-[#4CAF50]/10",
    collapsed: "px-3",
    expanded: "px-6"
  },
  
  userInitials: {
    base: `w-12 h-12 rounded-xl bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] flex items-center justify-center text-[#111111] font-bold text-xl ${animations.hoverScale}`
  },
  
  // Menu items
  menuList: {
    base: "space-y-1 px-2"
  },
  
  menuItem: {
    base: `relative flex items-center gap-3 py-3 rounded-xl font-medium transition-all duration-200 ${animations.transitionAll}`,
    active: "text-[#111111] bg-[#4CAF50]",
    inactive: "text-[#F2EEE6]/60 hover:text-[#F2EEE6] hover:bg-[#4CAF50]/10",
    collapsed: "justify-center px-0 mx-2",
    expanded: "px-4"
  },
  
  menuIcon: {
    active: "text-[#111111]",
    inactive: "text-[#F2EEE6]/50"
  },
  
  activeIndicator: "absolute right-4 w-2 h-2 bg-[#4CAF50] rounded-full animate-ping",
  
  // Toggle button
  toggleButton: {
    base: `absolute -right-3 top-12 z-20 w-6 h-6 bg-[#1F2A24] border border-[#4CAF50]/25 rounded-full flex items-center justify-center text-[#F2EEE6]/50 hover:text-[#4CAF50] hover:border-[#4CAF50]/60 hover:bg-[#222222] transition-all ${animations.hoverScale}`
  },
  
  // Footer section
  footerContainer: {
    base: "border-t border-[#4CAF50]/10 p-4",
    collapsed: "px-3",
    expanded: "px-6"
  },
  
  footerLink: {
    base: `flex items-center gap-3 py-2 rounded-xl font-medium text-[#F2EEE6]/60 hover:text-[#F2EEE6] hover:bg-[#4CAF50]/10 ${animations.transitionColors}`,
    collapsed: "justify-center"
  },
  
  logoutButton: {
    base: `flex items-center gap-3 py-2 rounded-xl font-medium text-[#F2EEE6]/60 hover:text-[#FF6347] hover:bg-[#FF6347]/10 w-full mt-1 ${animations.transitionColors}`,
    collapsed: "justify-center"
  },
  
  // Mobile sidebar
  mobileOverlay: `fixed inset-0 z-40 lg:hidden ${animations.fadeIn}`,
  mobileBackdrop: "absolute inset-0 bg-[#111111]/60 backdrop-blur-sm",
  
  mobileSidebar: {
    base: `absolute left-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#1F2A24] shadow-2xl rounded-r-2xl overflow-hidden border-r border-[#4CAF50]/15 ${animations.slideIn}`
  },
  
  mobileHeader: "p-6 flex justify-between items-center border-b border-[#4CAF50]/10",
  mobileUserContainer: "flex pt-28 items-center gap-3",
  mobileCloseButton: `p-2 rounded-lg hover:bg-[#4CAF50]/10 text-[#F2EEE6]/60 ${animations.hoverScale}`,
  
  mobileMenuList: "space-y-1",
  mobileMenuItem: {
    base: `flex items-center gap-4 px-6 py-4 font-medium ${animations.transitionAll}`,
    active: "text-[#111111] bg-[#4CAF50]",
    inactive: "text-[#F2EEE6]/60 hover:bg-[#4CAF50]/10"
  },
  
  mobileFooter: "border-t border-[#4CAF50]/10 p-6",
  mobileFooterLink: `flex items-center gap-4 py-2 font-medium text-[#F2EEE6]/60 hover:text-[#F2EEE6] ${animations.transitionColors}`,
  mobileLogoutButton: `flex items-center gap-4 py-2 font-medium text-[#F2EEE6]/60 hover:text-[#FF6347] w-full ${animations.transitionColors}`,
  
  // Mobile menu button
  mobileMenuButton: `lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#4CAF50] text-[#111111] rounded-full flex items-center justify-center shadow-xl ${animations.hoverScale} ${animations.pulse}`
};

// Helper function to combine class names
export const cn = (...classes) => classes.filter(Boolean).join(" ");

// Ajout des keyframes CSS pour les animations (à ajouter dans votre fichier CSS global)
export const animationKeyframes = `
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.animate-fadeIn { animation: fadeIn 0.3s ease-out; }
.animate-fadeInUp { animation: fadeInUp 0.4s ease-out; }
.animate-fadeInDown { animation: fadeInDown 0.4s ease-out; }
.animate-fadeInLeft { animation: fadeInLeft 0.4s ease-out; }
.animate-fadeInRight { animation: fadeInRight 0.4s ease-out; }
.animate-slideIn { animation: slideIn 0.3s ease-out; }
.animate-slideUp { animation: slideUp 0.3s ease-out; }
.animate-scaleIn { animation: scaleIn 0.2s ease-out; }
.animate-bounce { animation: bounce 1s ease-in-out infinite; }
.animate-shimmer {
  background: linear-gradient(90deg, transparent, rgba(76, 175, 80, 0.1), transparent);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
`;

export const styles = {
  // Layout and Container Styles
  layout: {
    root: `min-h-screen bg-[#222222] ${animations.fadeIn}`,
    mainContainer: (sidebarCollapsed) => 
      `p-4 pt-6 transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`,
  },

  // Header Styles
  header: {
    container: "flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4",
    title: "text-2xl font-bold text-[#F2EEE6]",
    subtitle: "text-[#F2EEE6]/55",
  },

  // Stat Card Styles
  statCards: {
    grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6",
    card: `bg-[#1F2A24] p-5 rounded-2xl shadow-sm border border-[#4CAF50]/12 ${animations.hoverLift}`,
    cardHeader: "flex justify-between items-start",
    cardTitle: "text-sm text-[#F2EEE6]/55",
    cardValue: "text-2xl font-bold text-[#F2EEE6] mt-1",
    iconContainer: (color) => `bg-[#4CAF50]/12 p-2 rounded-lg ${animations.hoverScale}`,
    icon: (color) => `w-5 h-5 text-[#4CAF50]`,
    cardFooter: "text-xs text-[#F2EEE6]/40 mt-3",
  },

  // Grid Layout
  grid: {
    main: "grid grid-cols-1 lg:grid-cols-3 gap-6",
    leftColumn: "lg:col-span-2 space-y-6",
    rightColumn: "lg:col-span-1 lg:-mx-3 space-y-6",
  },

  // Card Styles
  cards: {
    base: `bg-[#1F2A24] rounded-2xl p-6 shadow-sm border border-[#4CAF50]/12 ${animations.hoverLift}`,
    header: "flex justify-between items-center mb-6",
    title: `text-xl font-bold text-[#F2EEE6] flex items-center gap-3 ${animations.slideIn}`,
    titleIcon: "w-6 h-6",
  },

  // Recent Transactions Card
  transactions: {
    cardHeader: "flex justify-between items-center mb-4",
    cardTitle: "text-md md:text-xl lg:text-xl xl:text-xl font-bold text-[#F2EEE6] flex items-center gap-3",
    refreshButton: `p-2 rounded-lg hover:bg-[#4CAF50]/10 transition-colors ${animations.hoverScale}`,
    refreshIcon: (loading) => `w-5 h-5 text-[#F2EEE6]/50 ${loading ? 'animate-spin' : ''}`,
    dataStackingInfo: "flex items-center gap-2 text-xs text-[#F2EEE6]/50 mb-4 bg-[#81C784]/10 p-2 rounded-lg border border-[#81C784]/15",
    dataStackingIcon: "w-4 h-4 text-[#81C784]",
    listContainer: "space-y-4 max-h-[500px] -mx-5 overflow-y-auto pr-2",
    transactionItem: `flex items-center lg:flex-col xl:flex-row md:flex-row justify-between p-1 -mx-0 lg:p-4 md:p-4 hover:bg-[#4CAF50]/5 rounded-xl transition-all duration-300 border border-[#4CAF50]/8 ${animations.hoverLift}`,
    iconWrapper: (type) => type === 'income' ? 'bg-[#4CAF50]/15 text-[#4CAF50]' : 'bg-[#FF6347]/15 text-[#FF6347]',
    icon: "w-4 h-4",
    details: "min-w-0",
    description: "font-medium text-[#F2EEE6] truncate max-w-[120px]",
    meta: "text-xs text-[#F2EEE6]/45 mt-1",
    amount: (type) => `font-semibold ${type === 'income' ? 'text-[#4CAF50]' : 'text-[#FF6347]'}`,
    emptyState: `text-center py-8 ${animations.fadeIn}`,
    emptyIconContainer: "w-16 h-16 mx-auto mb-4 rounded-full bg-[#b8a8c4]/15 flex items-center justify-center",
    emptyIcon: "w-8 h-8 text-[#b8a8c4]",
    emptyText: "text-[#F2EEE6]/55 font-medium",
    viewAllContainer: "pt-4 border-t border-[#4CAF50]/12",
    viewAllButton: `w-full flex items-center justify-center gap-2 py-3 text-[#4CAF50] font-medium hover:bg-[#4CAF50]/10 rounded-xl ${animations.transitionColors}`,
  },

  // Spending by Category Card
  categories: {
    title: "text-lg md:text-xl lg:text-xl xl:text-xl font-bold text-[#F2EEE6] mb-6 flex items-center gap-3",
    titleIcon: "w-6 h-6 text-[#81C784]",
    list: "space-y-4",
    categoryItem: `flex items-center md:text-lg lg:text-sm xl:text-lg justify-between ${animations.hoverLift}`,
    categoryIconContainer: `bg-[#4CAF50]/10 p-2 rounded-lg ${animations.hoverScale}`,
    categoryIcon: "w-4 h-4 text-[#4CAF50]",
    categoryName: "font-medium text-[#F2EEE6]/80",
    categoryAmount: "font-semibold text-[#F2EEE6]",
    summaryContainer: "mt-6 pt-6 border-t border-[#4CAF50]/12",
    summaryGrid: "grid grid-cols-2 gap-4",
    summaryIncomeCard: `bg-[#1F2A24] border border-[#4CAF50]/15 rounded-xl p-4 ${animations.hoverLift}`,
    summaryExpenseCard: `bg-[#2a1f1a] border border-[#FF6347]/15 rounded-xl p-4 ${animations.hoverLift}`,
    summaryTitle: "text-sm text-[#F2EEE6]/50",
    summaryValue: "text-sm font-bold text-[#F2EEE6]",
  },

  // Color Helpers
  colors: {
    transaction: {
      text: (type) => type === 'income' ? 'text-[#4CAF50]' : 'text-[#FF6347]',
      bg: (type) => type === 'income' ? 'bg-[#4CAF50]/15 text-[#4CAF50]' : 'bg-[#FF6347]/15 text-[#FF6347]',
    },
    expenseChange: (change) => change > 0 ? 'text-[#FF6347]' : 'text-[#4CAF50]',
  },
};

// ─── Navbar Styles (version originale restaurée) ───────────────────────────
export const navbarStyles = {
  // Layout
  header: "sticky top-0 z-50 bg-[#1F2A24]/90 backdrop-blur-md border-b border-[#4CAF50]/15 shadow-sm",
  container: "flex items-center justify-between px-4 py-2.5 md:px-10 max-w-7xl mx-auto",

  // Logo
  logoContainer: "flex items-center gap-3 cursor-pointer group",
  logoImage: "w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#4CAF50]/20 group-hover:ring-[#4CAF50]/50 transition-all duration-200 flex-shrink-0",
  logoText: "text-xl md:text-2xl font-semibold text-[#F2EEE6] tracking-tight",

  // User zone
  userContainer: "relative",
  userButton: "flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#4CAF50]/10 transition-all duration-200 border border-transparent hover:border-[#4CAF50]/20",
  userAvatar: "w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] text-[#111111] font-bold text-sm shadow-sm",
  statusIndicator: "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#4CAF50] rounded-full border-2 border-[#1F2A24]",
  userTextContainer: "text-left hidden md:block",
  userName: "text-sm font-semibold text-[#F2EEE6] truncate max-w-[120px] leading-tight",
  userEmail: "text-[11px] text-[#F2EEE6]/40 truncate max-w-[120px] leading-tight",
  chevronIcon: (isOpen) =>
    `w-3.5 h-3.5 text-[#F2EEE6]/40 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`,

  // Dropdown
  dropdownMenu: "absolute top-12 right-0 w-60 bg-[#1F2A24] rounded-2xl shadow-xl border border-[#4CAF50]/15 z-50 overflow-hidden",
  dropdownHeader: "px-4 py-3.5 bg-[#222222] border-b border-[#4CAF50]/10",
  dropdownAvatar: "w-9 h-9 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] flex items-center justify-center text-[#111111] font-bold text-base shadow-sm",
  dropdownName: "text-sm font-semibold text-[#F2EEE6] leading-tight",
  dropdownEmail: "text-[11px] text-[#F2EEE6]/40 leading-tight mt-0.5",

  // Menu items
  menuItemContainer: "p-2",
  menuItem: "w-full px-3 py-2.5 text-left hover:bg-[#4CAF50]/10 text-sm text-[#F2EEE6]/70 flex items-center gap-3 rounded-xl transition-colors duration-150",
  menuItemBorder: "p-2 border-t border-[#4CAF50]/10",
  logoutButton: "flex w-full items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#FF6347]/10 text-[#FF6347] rounded-xl transition-colors duration-150",
};