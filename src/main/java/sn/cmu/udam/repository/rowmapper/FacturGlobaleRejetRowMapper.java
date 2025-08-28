package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.FacturGlobaleRejet;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link FacturGlobaleRejet}, with proper type conversions.
 */
@Service
public class FacturGlobaleRejetRowMapper implements BiFunction<Row, String, FacturGlobaleRejet> {

    private final ColumnConverter converter;

    public FacturGlobaleRejetRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link FacturGlobaleRejet} stored in the database.
     */
    @Override
    public FacturGlobaleRejet apply(Row row, String prefix) {
        FacturGlobaleRejet entity = new FacturGlobaleRejet();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
