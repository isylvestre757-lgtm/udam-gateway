import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApplicationConfigService {
  private endpointPrefix = '';
  private endpointPrefixBackendGestudam = '';
  private endpointPrefixBackendAdmin = '';
  private endpointPrefixBackendSitfac = '';
  setEndpointPrefix(endpointPrefix: string): void {
    this.endpointPrefix = endpointPrefix;
  }

  getEndpointFor(api: string, microservice?: string): string {
    if (microservice) {
      return `${this.endpointPrefix}services/${microservice}/${api}`;
    }
    return `${this.endpointPrefix}${api}`;
  }

  setEndpointPrefixBackendGestudam(endpointPrefixBackendGestudam: string): void {
    this.endpointPrefixBackendGestudam = endpointPrefixBackendGestudam;
  }

  getEndpointForBackendGestudam(api: string, microservice?: string): string {
    if (microservice) {
      return `${this.endpointPrefixBackendGestudam}services/${microservice}/${api}`;
    }
    return `${this.endpointPrefixBackendGestudam}${api}`;
  }

  setEndpointPrefixBackendAdmin(endpointPrefixBackendAdmin: string): void {
    this.endpointPrefixBackendAdmin = endpointPrefixBackendAdmin;
  }

  getEndpointForBackendAdmin(api: string, microservice?: string): string {
    if (microservice) {
      return `${this.endpointPrefixBackendAdmin}services/${microservice}/${api}`;
    }
    return `${this.endpointPrefixBackendAdmin}${api}`;
  }

  setEndpointPrefixBackendSitfac(endpointPrefixBackendSitfac: string): void {
    this.endpointPrefixBackendSitfac = endpointPrefixBackendSitfac;
  }

  getEndpointForBackendSitfac(api: string, microservice?: string): string {
    if (microservice) {
      return `${this.endpointPrefixBackendSitfac}services/${microservice}/${api}`;
    }
    return `${this.endpointPrefixBackendSitfac}${api}`;
  }
}
