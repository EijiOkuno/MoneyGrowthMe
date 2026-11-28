package com.myfinance.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.Transient;
import org.springframework.data.domain.Persistable;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

@Table("transactions")
public class Transaction implements Persistable<String> {
	@Id
	private String id;
	private String type;
	private Integer amount;

	@Column("category_id")
	private String categoryId;

	@Column("account_id")
	private String accountId;
	
	@Column("destination_account_id")
	private String destinationAccountId;
	
	@Column("transaction_date")
	private String transactionDate;
	
	@Column("payment_method")
	private String paymentMethod;
	private String memo;
	
	@Column("created_at")
	private String createdAt;
	
	@Column("updated_at")
	private String updatedAt;
	
	@Transient
	private boolean isNew = false;
	
	@Override
	public boolean isNew() {
		return isNew;
	}
	
	public void markNew() {
		this.isNew = true;
	}
	
	public String getId() { return id; }
	public void setId(String id) { this.id = id; }
	public String getType() { return type; }
	public void setType(String type) { this.type = type; }
	public Integer getAmount() { return amount; }
	public void setAmount(Integer amount) { this.amount = amount; }
	public String getCategoryId() { return categoryId; }
	public void setCategoryId(String categoryId) { this.categoryId = categoryId; }
	public String getAccountId() { return accountId; }
	public void setAccountId(String accountId) { this.accountId = accountId; }
	public String getDestinationAccountId() { return destinationAccountId; }
	public void setDestinationAccountId(String destinationAccountId) { this.destinationAccountId = destinationAccountId; }
	public String getTransactionDate() { return transactionDate; }
	public void setTransactionDate(String transactionDate) { this.transactionDate = transactionDate; }
	public String getPaymentMethod() { return paymentMethod; }
	public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
	public String getMemo() { return memo; }
	public void setMemo(String memo) { this.memo = memo; }
	public String getCreatedAt() { return createdAt; }
	public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
	public String getUpdatedAt() { return updatedAt; }
	public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}