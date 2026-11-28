package com.myfinance.service;

import com.myfinance.dto.TransactionCreateRequest;
import com.myfinance.entity.Account;
import com.myfinance.entity.Category;
import com.myfinance.entity.Transaction;
import com.myfinance.repository.AccountRepository;
import com.myfinance.repository.CategoryRepository;
import com.myfinance.repository.TransactionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class TransactionService {
	private static final Set<String> ALLOWED_TYPES = Set.of("INCOME", "EXPENSE");
	private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

	private final TransactionRepository transactionRepository;
	private final AccountRepository accountRepository;
	private final CategoryRepository categoryRepository;

	public TransactionService(
			TransactionRepository transactionRepository,
			AccountRepository accountRepository,
			CategoryRepository categoryRepository) {
		this.transactionRepository = transactionRepository;
		this.accountRepository = accountRepository;
		this.categoryRepository = categoryRepository;
	}

	public List<Transaction> findAll() {
		List<Transaction> list = new ArrayList<>();
		transactionRepository.findAll().forEach(list::add);
		list.sort(
				Comparator
						.comparing(Transaction::getTransactionDate, Comparator.nullsLast(Comparator.reverseOrder()))
						.thenComparing(Transaction::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder()))
		);
		return list;
	}

	@Transactional
	public Transaction create(TransactionCreateRequest request) {
		validateRequest(request);

		Category category = categoryRepository.findById(request.getCategoryId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "カテゴリーが存在しません"));
		if (!category.getType().equals(request.getType())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "取引種別とカテゴリー種別が一致しません");
		}

		Account account = accountRepository.findById(request.getAccountId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "口座が存在しません"));

		String now = LocalDateTime.now().format(FORMATTER);

		Transaction tx = new Transaction();
		tx.setId(UUID.randomUUID().toString());
		tx.markNew();
		tx.setType(request.getType());
		tx.setAmount(request.getAmount());
		tx.setCategoryId(request.getCategoryId());
		tx.setAccountId(request.getAccountId());
		tx.setDestinationAccountId(null);
		tx.setTransactionDate(request.getTransactionDate());
		tx.setPaymentMethod(request.getPaymentMethod());
		tx.setMemo(request.getMemo());
		tx.setCreatedAt(now);
		tx.setUpdatedAt(now);

		Transaction saved = transactionRepository.save(tx);
		applyBalance(account, delta(request.getType(), request.getAmount()), now);
		return saved;
	}

	@Transactional
	public Transaction update(String id, TransactionCreateRequest request) {
		Transaction tx = transactionRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "取引が見つかりません"));

		if (!ALLOWED_TYPES.contains(tx.getType())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "この種別の編集には未対応です");
		}

		validateRequest(request);

		Category category = categoryRepository.findById(request.getCategoryId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "カテゴリーが存在しません"));
		if (!category.getType().equals(request.getType())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "取引種別とカテゴリー種別が一致しません");
		}

		Account newAccount = accountRepository.findById(request.getAccountId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "口座が存在しません"));

		String now = LocalDateTime.now().format(FORMATTER);

		Account oldAccount = accountRepository.findById(tx.getAccountId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "旧口座が存在しません"));

		// 1) 旧影響を取り消し
		applyBalance(oldAccount, reverseDelta(tx.getType(), tx.getAmount()), now);

		// 2) 本体を更新
		tx.setType(request.getType());
		tx.setAmount(request.getAmount());
		tx.setCategoryId(request.getCategoryId());
		tx.setAccountId(request.getAccountId());
		tx.setDestinationAccountId(null);
		tx.setTransactionDate(request.getTransactionDate());
		tx.setPaymentMethod(request.getPaymentMethod());
		tx.setMemo(request.getMemo());
		tx.setUpdatedAt(now);
		Transaction saved = transactionRepository.save(tx);

		// 3) 新影響を適用
		Account accountForApply = request.getAccountId().equals(oldAccount.getId())
				? oldAccount
				: newAccount;
		applyBalance(accountForApply, delta(request.getType(), request.getAmount()), now);

		return saved;
	}

	@Transactional
	public void delete(String id) {
		Transaction tx = transactionRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "取引が見つかりません"));

		if (!ALLOWED_TYPES.contains(tx.getType())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "この種別の削除には未対応です");
		}

		Account account = accountRepository.findById(tx.getAccountId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "口座が存在しません"));

		String now = LocalDateTime.now().format(FORMATTER);
		applyBalance(account, reverseDelta(tx.getType(), tx.getAmount()), now);
		transactionRepository.delete(tx);
	}

	private void validateRequest(TransactionCreateRequest request) {
		if (request.getType() == null || !ALLOWED_TYPES.contains(request.getType())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "type は INCOME または EXPENSE です");
		}
		if (request.getAmount() == null || request.getAmount() < 0) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "amount は 0 以上の整数です");
		}
		if (request.getCategoryId() == null || request.getAccountId() == null || request.getTransactionDate() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "categoryId / accountId / transactionDate は必須です");
		}
	}

	private int delta(String type, int amount) {
		return "INCOME".equals(type) ? amount : -amount;
	}

	private int reverseDelta(String type, int amount) {
		return -delta(type, amount);
	}

	private void applyBalance(Account account, int amountDelta, String now) {
		account.setBalance(account.getBalance() + amountDelta);
		account.setUpdatedAt(now);
		accountRepository.save(account);
	}
}