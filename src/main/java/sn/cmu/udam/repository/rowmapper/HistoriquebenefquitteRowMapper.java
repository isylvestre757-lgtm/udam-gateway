package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.Historiquebenefquitte;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link Historiquebenefquitte}, with proper type conversions.
 */
@Service
public class HistoriquebenefquitteRowMapper implements BiFunction<Row, String, Historiquebenefquitte> {

    private final ColumnConverter converter;

    public HistoriquebenefquitteRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link Historiquebenefquitte} stored in the database.
     */
    @Override
    public Historiquebenefquitte apply(Row row, String prefix) {
        Historiquebenefquitte entity = new Historiquebenefquitte();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
