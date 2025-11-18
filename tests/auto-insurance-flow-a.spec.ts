import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.moneygeek.com/insurance/auto/compare-quotes/currently-insured');

  // Q1: Have you had car insurance in the past 30 days?
  await expect(page.getByText('%')).toBeVisible();
  await expect(page.locator('.w-full.h-\\[4px\\]')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Have you had car insurance in' })).toBeVisible();
  await expect(page.getByText('It\'s okay if you don\'t - we\'')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Yes' }).click();

  // Q2: Who's your current insurance provider?
  await expect(page.getByText('%')).toBeVisible();
  await expect(page.locator('.w-full.h-\\[4px\\]')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Who\'s your current insurance' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Allstate' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'American Family' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Farmer\'s Insurance' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'GEICO' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Liberty Mutual' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Nationwide' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Progressive' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'State Farm' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Travelers Insurance' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Other' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Allstate' }).click();

  // Q3.1: How many tickets or accidents have you had in the past 3 years?
  await expect(page.getByText('%')).toBeVisible();
  await expect(page.locator('.w-full.h-\\[4px\\]')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'How many tickets or accidents' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No tickets or accidents' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'One' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Two' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Three' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Four' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Five or more' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'No tickets or accidents' }).click();

  // Q4.1: What's your vehicle year?
  await expect(page.getByText('%')).toBeVisible();
  await expect(page.locator('.w-full.h-\\[4px\\]')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What\'s your vehicle year?' })).toBeVisible();
  await expect(page.locator('div').filter({ hasText: /^2026$/ }).nth(4)).toBeVisible();
  await page.locator('.css-1dicu0t-control > div:nth-child(2)').click();
  await page.getByRole('option', { name: '2026' }).click();

  // Q4.2: What's your vehicle make?
  await expect(page.getByText('%')).toBeVisible();
  await expect(page.locator('.w-full.h-\\[4px\\]')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What\'s your vehicle make?' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'ACURA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'ASTON MARTIN' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'AUDI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'BMW' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'BUGATTI RIMAC' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'BUICK' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'CADILLAC' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'CHEVROLET' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'CHRYSLER' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'DODGE' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'FERRARI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'FORD' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'GENESIS' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'GMC' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'HONDA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'HYUNDAI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'INFINITI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'JAGUAR' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'JEEP' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'KIA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'LAND ROVER' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'LEXUS' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'LINCOLN' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'LUCID MOTORS' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'MAZDA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'MERCEDES-BENZ' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'MINI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'MITSUBISHI' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'NISSAN' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'POLESTAR' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'PORSCHE' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'RAM' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'RIVIAN' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'SUBARU' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'TESLA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'TOYOTA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'VOLKSWAGEN' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'VOLVO' })).toBeVisible();
  await page.locator('div').filter({ hasText: /^ACURA$/ }).first().click();

  // Q4.3: What's your vehicle model?
  await expect(page.getByRole('heading', { name: 'What\'s your vehicle model?' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'INTEGRA' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'MDX' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'RDX' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'ZDX' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'INTEGRA' }).click();


  // Q4.4: Do you want to add another vehicle to your quote?
  await expect(page.getByRole('heading', { name: 'Do you want to add another' })).toBeVisible();
  await expect(page.getByText('Multiple vehicles are')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes, I\'d like to add another' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No, just one vehicle for now' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'No, just one vehicle for now' }).click();

  // Q5: Will there be multiple drivers on your policy?
  await expect(page.getByRole('heading', { name: 'Will there be multiple' })).toBeVisible();
  await expect(page.getByText('This could lead to discounts')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Yes' }).click();


  // Q6: Are you or any family members in the military?
  await expect(page.getByRole('heading', { name: 'Are you or any family members' })).toBeVisible();
  await expect(page.getByText('Active duty, veterans,')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Yes' }).click();
  await page.locator('label').filter({ hasText: 'Yes' }).click();

  // Q7: Are you married or engaged?
  await expect(page.getByRole('heading', { name: 'Are you married or engaged?' })).toBeVisible();
  await expect(page.getByText('Used to calculate your rates')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Yes' }).click();

  // Q8: Are you a homeowner?
  await expect(page.getByRole('heading', { name: 'Are you a homeowner?' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No' })).toBeVisible();
  await page.locator('label').filter({ hasText: 'Yes' }).click();

  // Q9: Would you like to bundle auto and home insurance?
  await expect(page.getByRole('heading', { name: 'Would you like to bundle auto' })).toBeVisible();
  await expect(page.getByText('You could potentially save up')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Yes, I\'m interested in' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'No, I only need auto insurance' })).toBeVisible();
  await page.locator('div').filter({ hasText: /^Yes, I'm interested in bundling$/ }).first().click();
  
  // Q10: What's your gender identity?
  await expect(page.getByRole('heading', { name: 'What\'s your gender identity?' })).toBeVisible();
  await expect(page.getByText('Some insurers need this')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: /^Male$/ })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Female' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Non-binary' })).toBeVisible();
  await page.locator('label').filter({ hasText: /^Male$/ }).click();

  // Q11: Select your birthdate.
  await expect(page.getByRole('heading', { name: 'Select your birthdate.' })).toBeVisible();
  await expect(page.getByText('Insurers use your age to')).toBeVisible();
  await expect(page.locator('div').filter({ hasText: /^Month$/ }).nth(2)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: /^Day$/ }).nth(2)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: /^Year$/ }).nth(2)).toBeVisible();
  await expect(page.getByText('MonthDayYearContinueYour')).toBeVisible();
  await expect(page.getByText('Your information is safe &')).toBeVisible();
  await page.locator('.css-1fyp00r-control > div:nth-child(2)').first().click();
  await page.getByRole('option', { name: 'January' }).click();
  await page.getByRole('option', { name: '01' }).click();
  await page.getByRole('option', { name: '2007' }).click();

  // Q12: What's your street address?
  await expect(page.getByRole('heading', { name: 'What\'s your street address?' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'e.g. 123 Main St, Anytown, USA' })).toBeVisible();
  await page.getByRole('textbox', { name: 'e.g. 123 Main St, Anytown, USA' }).click();
  await page.getByRole('textbox', { name: 'e.g. 123 Main St, Anytown, USA' }).fill('california');
  await expect(page.getByRole('textbox', { name: 'e.g. 123 Main St, Anytown, USA' })).toBeVisible();
  await page.getByRole('textbox', { name: 'e.g. 123 Main St, Anytown, USA' }).click();
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();

  // Q13: What's your name?
  await expect(page.getByRole('heading', { name: 'What\'s your name?' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('automation');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('automationt');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();

  // Q14: What's your email?
  await expect(page.getByRole('heading', { name: 'What\'s your email?' })).toBeVisible();
  //await expect(page.getByText('Create an account and save')).toBeVisible();
  //await expect(page.getByRole('button', { name: 'Process without account' })).toBeVisible();
  await expect(page.getByText('Your information is safe &')).toBeVisible();
  await expect(page.getByText('By submitting, I understand')).toBeVisible();
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).fill('rav');
  await page.getByRole('textbox', { name: 'Email Address' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('automation@moneygeek.com');
  //await expect(page.getByRole('button', { name: 'SIGN UP AND SEE MATCHES' })).toBeVisible();
  //await page.getByRole('button', { name: 'SIGN UP AND SEE MATCHES' }).click();


});