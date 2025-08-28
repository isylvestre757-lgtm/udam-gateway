package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.ReceptionFactG;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link ReceptionFactG}, with proper type conversions.
 */
@Service
public class ReceptionFactGRowMapper implements BiFunction<Row, String, ReceptionFactG> {

    private final ColumnConverter converter;

    public ReceptionFactGRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link ReceptionFactG} stored in the database.
     */
    @Override
    public ReceptionFactG apply(Row row, String prefix) {
        ReceptionFactG entity = new ReceptionFactG();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
