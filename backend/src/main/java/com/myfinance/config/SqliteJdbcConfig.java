package com.myfinance.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jdbc.core.dialect.JdbcArrayColumns;
import org.springframework.data.jdbc.core.dialect.JdbcDialect;
import org.springframework.data.jdbc.repository.config.AbstractJdbcConfiguration;
import org.springframework.data.relational.core.dialect.AnsiDialect;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcOperations;

@Configuration
public class SqliteJdbcConfig extends AbstractJdbcConfiguration {

	@Override
	public JdbcDialect jdbcDialect(NamedParameterJdbcOperations operations) {
		return SqliteJdbcDialect.INSTANCE;
	}

	static final class SqliteJdbcDialect extends AnsiDialect implements JdbcDialect {
		static final SqliteJdbcDialect INSTANCE = new SqliteJdbcDialect();

		private SqliteJdbcDialect() {
		}

		@Override
		public JdbcArrayColumns getArraySupport() {
			return JdbcArrayColumns.unsupported();
		}
	}
}