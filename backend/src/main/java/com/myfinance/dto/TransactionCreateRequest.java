package com.myfinance.dto;

public class TransactionCreateRequest {
	private String type;             // INCOME / EXPENSE
	private Integer amount;
	private String categoryId;
	private String accountId;
	private String transactionDate;  // YYYY-MM-DD
	private String paymentMethod;
	private String memo;

	public String getType() { return type; }
	public void setType(String type) { this.type = type; }
	public Integer getAmount() { return amount; }
	public void setAmount(Integer amount) { this.amount = amount; }
	public String getCategoryId() { return categoryId; }
	public void setCategoryId(String categoryId) { this.categoryId = categoryId; }
	public String getAccountId() { return accountId; }
	public void setAccountId(String accountId) { this.accountId = accountId; }
	public String getTransactionDate() { return transactionDate; }
	public void setTransactionDate(String transactionDate) { this.transactionDate = transactionDate; }
	public String getPaymentMethod() { return paymentMethod; }
	public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
	public String getMemo() { return memo; }
	public void setMemo(String memo) { this.memo = memo; }
}