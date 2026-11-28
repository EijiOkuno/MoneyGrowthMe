package com.myfinance.repository;

import com.myfinance.entity.Category;
import org.springframework.data.repository.ListCrudRepository;

import java.util.List;

public interface CategoryRepository extends ListCrudRepository<Category, String> {
  List<Category> findAllByOrderByTypeAscSortOrderAsc();
}