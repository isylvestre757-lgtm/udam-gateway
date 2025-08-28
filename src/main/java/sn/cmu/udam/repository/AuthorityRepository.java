package sn.cmu.udam.repository;

import org.springframework.data.r2dbc.repository.R2dbcRepository;
import sn.cmu.udam.domain.Authority;

/**
 * Spring Data R2DBC repository for the {@link Authority} entity.
 */
public interface AuthorityRepository extends R2dbcRepository<Authority, String> {}
