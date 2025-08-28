package sn.cmu.udam.domain;

import java.io.Serializable;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.Transient;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

/**
 * A ConvensionPaquetServiceOffert.
 */
@Table("convension_paquet_service_offert")
public class ConvensionPaquetServiceOffert implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    private Long id;

    // jhipster-needle-entity-add-field - JHipster will add fields here
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ConvensionPaquetServiceOffert id(Long id) {
        this.id = id;
        return this;
    }

    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof ConvensionPaquetServiceOffert)) {
            return false;
        }
        return id != null && id.equals(((ConvensionPaquetServiceOffert) o).id);
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "ConvensionPaquetServiceOffert{" +
            "id=" + getId() +
            "}";
    }
}
