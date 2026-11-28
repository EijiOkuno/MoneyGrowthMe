package com.myfinance.repository;

import com.myfinance.entity.Transaction;
import org.springframework.data.repository.ListCrudRepository;

import java.util.List;

public interface TransactionRepository extends ListCrudRepository<Transaction, String> {}