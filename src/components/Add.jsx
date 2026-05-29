import React from 'react'
import { modalStyles } from '../assets/dummyStyles'
import { X } from 'lucide-react';

const AddTransactionModal = ({
  showModal,
  setShowModal,
  newTransaction,
  setNewTransaction,
  handleAddTransaction,
  type = "both",
  title = "Add New Transaction",
  buttonText = "Add Transaction",
  categories = ["Food", "Housing", "Transport", "Shopping", "Entertainment", "Utilities", "Healthcare", "Salary", "Freelance", "Investments", "Bonus", "Other"],
  color = "teal"
}) => {
  if (!showModal) return null;

  // Get current date in YYYY-MM-DD format
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentDate = today.toISOString().split('T')[0];
  const minDate = `${currentYear}-01-01`;

  const colorClass = modalStyles.colorClasses[color];

  return (
    <div className={modalStyles.overlay}>
      <div className={modalStyles.modalContainer}>
        <div className={modalStyles.modalHeader}>
          <h3 className={modalStyles.modalTitle}>{title}</h3>
          <button
            className={modalStyles.closeButton}
            onClick={() => setShowModal(false)}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          handleAddTransaction();
        }}>
          <div className={modalStyles.form}>

            {/* Description */}
            <div>
              <label className={modalStyles.label}>Description</label>
              <input
                type="text"
                value={newTransaction.description}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }));
                }}
                className={modalStyles.input(colorClass.ring)}
                placeholder={
                  type === "both"
                    ? "e.g. Salary, Grocery Shopping, etc."
                    : "e.g. Rent, Groceries, etc."
                }
                required
              />
            </div>

            {/* Amount */}
            <div>
              <label className={modalStyles.label}>Amount</label>
              <input
                type="number"
                value={newTransaction.amount}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    amount: e.target.value,
                  }));
                }}
                className={modalStyles.input(colorClass.ring)}
                placeholder="0.00"
                required
              />
            </div>

            {/* Date */}
            <div>
              <label className={modalStyles.label}>Date</label>
              <input
                type="date"
                value={newTransaction.date}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }));
                }}
                className={modalStyles.input(colorClass.ring)}
                min={minDate}
                max={currentDate}
                required
              />
            </div>
            <div>
              <label className={modalStyles.label}>Category</label>
              <select
                value={newTransaction.category}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }));
                }}
                className={modalStyles.input(colorClass.ring)}
                required
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Type (income / expense) */}
            {type === "both" && (
              <div>
                <label className={modalStyles.label}>Type</label>
                <div className={modalStyles.typeButtonContainer}>
                  <button
                    type="button"
                    className={modalStyles.typeButton(
                      newTransaction.type === 'income',
                      modalStyles.colorClasses.teal.typeButtonSelected
                    )}
                    onClick={() =>
                      setNewTransaction((prev) => ({ ...prev, type: 'income' }))
                    }
                  >
                    Income
                  </button>
                  <button
                    type="button"
                    className={modalStyles.typeButton(
                      newTransaction.type === 'expense',
                      modalStyles.colorClasses.orange.typeButtonSelected
                    )}
                    onClick={() =>
                      setNewTransaction((prev) => ({ ...prev, type: 'expense' }))
                    }
                  >
                    Expense
                  </button>
                </div>
              </div>
            )}

            <button type="submit"
              className={modalStyles.submitButton(colorClass.button)}
            >
              {buttonText}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
};

export default AddTransactionModal; 