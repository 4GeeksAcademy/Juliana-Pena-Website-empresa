import type { Candidate } from "../types/models";

/**
 * Validates a candidate's full name.
 */
export function isValidFullName(fullName: string): boolean {
  const normalizedName = fullName.trim();

  if (!normalizedName) return false;

  return normalizedName.split(/\s+/).length >= 2;
} 

/**
 * Validates an email address.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates an international phone number.
 */
export function isValidPhone(phone: string): boolean {
  return /^\+\d{1,4}\d{6,14}$/.test(phone.replace(/[\s()-]/g, ""));
}

/**
 * Validates years of professional experience.
 */
export function isValidExperience(years: number): boolean {
  return Number.isFinite(years) && years >= 0 && years <= 50;
}

/**
 * Validates a LinkedIn URL when provided.
 */
export function isValidLinkedIn(linkedin?: string): boolean {
  if (!linkedin) return true;

  try {
    const url = new URL(linkedin);
    return url.protocol === "https:" &&
      (url.hostname === "linkedin.com" ||
       url.hostname.endsWith(".linkedin.com"));
  } catch {
    return false;
  }
}

/**
 * Validates candidate comments.
 */
export function isValidComments(comments?: string): boolean {
  return !comments || comments.length <= 500;
}

/**
 * Validates the candidate's required information.
 */
export function validateCandidate(candidate: Candidate): boolean {
  return (
    isValidFullName(candidate.fullName) &&
    isValidEmail(candidate.email) &&
    isValidPhone(candidate.phone) &&
    isValidExperience(candidate.yearsExperience) &&
    isValidLinkedIn(candidate.linkedin) &&
    isValidComments(candidate.comments) &&
    candidate.dataPolicyAccepted === true
  );
}
