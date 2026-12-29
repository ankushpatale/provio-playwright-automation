import { expect, test } from "@playwright/test";
import { loginAsTestUser } from "../../src/provio/helpers/auth";
import { DashboardPage } from "../../src/provio/pages/dashboard.page";
import { AddPatientPage } from "../../src/provio/pages/addPatient.page";


function generateUniquePatientNames() {
    const fourDigitSuffix = String(1000 + Math.floor(Math.random() * 9000));
    return {
        firstName: `Test-First-Name${fourDigitSuffix}`,
        lastName: `Test-Last-Name${fourDigitSuffix}`,
    };
}

function generatePatientAgeAndDateOfBirth() {
    const age = 20 + Math.floor(Math.random() * 11);
    const today = new Date();
    const dateOfBirth = new Date(
        today.getFullYear() - age,
        today.getMonth(),
        today.getDate()
    );
    const month = String(dateOfBirth.getMonth() + 1).padStart(2, "0");
    const day = String(dateOfBirth.getDate()).padStart(2, "0");

    return {
        age,
        dateOfBirth: `${month}/${day}/${dateOfBirth.getFullYear()}`,
    };
}

test.describe("Add Patient Tests", () => {
    test.setTimeout(60_000);

    test("user can create a patient", async ({ page }) => {
        console.log("Step 1: Log in as the test user");
        await loginAsTestUser(page);

        console.log("Step 2: Open the Patients tab");
        await DashboardPage.toggleSidebar(page);
        await DashboardPage.openTab(page, "Patients");

        console.log("Step 3: Open the Add Patients page");
        await AddPatientPage.openPatients(page);

        console.log("Step 4: Open the Add Patient modal");
        await AddPatientPage.openAddPatientModal(page);

        const { firstName, lastName } = generateUniquePatientNames();

        console.log("Step 5: Select a facility");
        await AddPatientPage.selectFacility(page);

        console.log("Step 6: Enter room number 1234");
        await AddPatientPage.enterRoomNumber(page, "1234");

        console.log("Step 7: Select a patient type");
        await AddPatientPage.selectPatientType(page);

        console.log("Step 8: Open Demographics");
        await AddPatientPage.openDemographics(page);
        const { age, dateOfBirth } = generatePatientAgeAndDateOfBirth();

        console.log(`Step 9: Enter first name ${firstName}`);
        await AddPatientPage.enterFirstName(page, firstName);

        console.log(`Step 10: Enter last name ${lastName}`);
        await AddPatientPage.enterLastName(page, lastName);

        console.log(`Step 11: Enter date of birth ${dateOfBirth}`);
        await AddPatientPage.enterDateOfBirth(page, dateOfBirth);

        console.log("Step 12: Select gender");
        await AddPatientPage.selectGender(page, "Male");

        console.log(`Step 13: Enter age ${age}`);
        await AddPatientPage.enterAge(page, age);

        console.log("Step 14: Enter emergency contact name");
        await AddPatientPage.enterEmergencyContactName(page, "Test Emergency Contact");

        console.log("Step 15: Enter emergency contact phone");
        await AddPatientPage.enterEmergencyContactPhone(page, "5551234567");

        console.log("Step 16: Submit the patient");
        await AddPatientPage.submit(page);

        // console.log("Step 17: Verify the created patient");
        // await expect(page.getByText(firstName, { exact: true })).toBeVisible();
    });
});