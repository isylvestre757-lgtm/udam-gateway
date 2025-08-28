package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.Testttt;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link Testttt}, with proper type conversions.
 */
@Service
public class TesttttRowMapper implements BiFunction<Row, String, Testttt> {

    private final ColumnConverter converter;

    public TesttttRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link Testttt} stored in the database.
     */
    @Override
    public Testttt apply(Row row, String prefix) {
        Testttt entity = new Testttt();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
