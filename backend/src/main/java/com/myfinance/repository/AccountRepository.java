package com.myfinance.repository;

import com.myfinance.entity.Account;
import org.springframework.data.repository.ListCrudRepository;

import java.util.List;

public interface AccountRepository extends ListCrudRepository<Account, String> {
	List<Account> findAllByOrderBySortOrderAsc();
}