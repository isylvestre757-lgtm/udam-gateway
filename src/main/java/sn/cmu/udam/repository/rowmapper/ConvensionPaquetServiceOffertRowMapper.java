package sn.cmu.udam.repository.rowmapper;

import io.r2dbc.spi.Row;
import java.util.function.BiFunction;
import org.springframework.stereotype.Service;
import sn.cmu.udam.domain.ConvensionPaquetServiceOffert;
import sn.cmu.udam.service.ColumnConverter;

/**
 * Converter between {@link Row} to {@link ConvensionPaquetServiceOffert}, with proper type conversions.
 */
@Service
public class ConvensionPaquetServiceOffertRowMapper implements BiFunction<Row, String, ConvensionPaquetServiceOffert> {

    private final ColumnConverter converter;

    public ConvensionPaquetServiceOffertRowMapper(ColumnConverter converter) {
        this.converter = converter;
    }

    /**
     * Take a {@link Row} and a column prefix, and extract all the fields.
     * @return the {@link ConvensionPaquetServiceOffert} stored in the database.
     */
    @Override
    public ConvensionPaquetServiceOffert apply(Row row, String prefix) {
        ConvensionPaquetServiceOffert entity = new ConvensionPaquetServiceOffert();
        entity.setId(converter.fromRow(row, prefix + "_id", Long.class));
        return entity;
    }
}
