package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.FactureGlobaleRejet;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link FactureGlobaleRejet}, with proper type conversions.
 */
@Service
public class FactureGlobaleRejetRowMapper implements BiFunction<Row, String, FactureGlobaleRejet> {

    private final ColumnConverter converter;

    public FactureGlobaleRejetRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link FactureGlobaleRejet} stored in the database.
     */
    @Override
    public FactureGlobaleRejet apply(Row row, String prefix) {
        FactureGlobaleRejet entity = new FactureGlobaleRejet();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
