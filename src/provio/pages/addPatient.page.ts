import type { Page } from "@playwright/test";
import addPatientLocatorsJSON from "../locators/addPatient.locators.json";

type LocatorMap = Record<string, string>;

const loc = addPatientLocatorsJSON as typeof addPatientLocatorsJSON & LocatorMap;

export class AddPatientPage {

  static async openPatients(page: Page) {
    await page.locator(loc.addPatientsNavigationLink).click();
  }

  static async openAddPatientModal(page: Page) {
    await page.locator(loc.addPatientButton).click();
  }

  static async selectFacility(page: Page) {
    const facilitySelect = page.locator(loc.patientModal).locator(loc.facilitySelect);
    await facilitySelect.locator(loc.reactSelectCombobox).click();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
  }

  static async enterRoomNumber(page: Page, roomNumber: string) {
    await page.locator(loc.patientModal).locator(loc.roomNumber).fill(roomNumber);
  }

  static async selectPatientType(page: Page) {
    const patientTypeSelect = page.locator(loc.patientModal).locator(loc.patientTypeSelect);
    await patientTypeSelect.locator(loc.reactSelectCombobox).click();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
  }

  static async openDemographics(page: Page) {
    await page.locator(loc.patientModal).locator(loc.demographicsTab).click();
  }

  static async enterFirstName(page: Page, firstName: string) {
    await page.locator(loc.patientModal).locator(loc.firstName).fill(firstName);
  }

  static async enterLastName(page: Page, lastName: string) {
    await page.locator(loc.patientModal).locator(loc.lastName).fill(lastName);
  }

  static async enterDateOfBirth(page: Page, dateOfBirth: string) {
    await page.locator(loc.patientModal).locator(loc.dateOfBirth).fill(dateOfBirth);
  }

  static async selectGender(page: Page, gender: "Male" | "Female") {
    await page.locator(loc.patientModal).locator(loc.gender).selectOption(gender);
  }

  static async enterAge(page: Page, age: number) {
    await page.locator(loc.patientModal).locator(loc.age).fill(String(age));
  }

  static async enterEmergencyContactName(page: Page, emergencyName: string) {
    await page.locator(loc.patientModal).locator(loc.emergencyName).fill(emergencyName);
  }

  static async enterEmergencyContactPhone(page: Page, emergencyPhone: string) {
    await page.locator(loc.patientModal).locator(loc.emergencyPhone).fill(emergencyPhone);
  }

  static async submit(page: Page) {
    await page.locator(loc.patientModal).locator(loc.submitPatient).click();
  }
}