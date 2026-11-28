package com.myfinance.controller;

import com.myfinance.dto.TransactionCreateRequest;
import com.myfinance.entity.Transaction;
import com.myfinance.service.TransactionService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
	private final TransactionService transactionService;

	public TransactionController(TransactionService transactionService) {
		this.transactionService = transactionService;
	}

	@GetMapping
	public List<Transaction> list() {
		return transactionService.findAll();
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public Transaction create(@RequestBody TransactionCreateRequest request) {
		return transactionService.create(request);
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable String id) {
		transactionService.delete(id);
	}

	@PutMapping("/{id}")
	public Transaction update(
			@PathVariable String id,
			@RequestBody TransactionCreateRequest request) {
		return transactionService.update(id, request);
	}
}