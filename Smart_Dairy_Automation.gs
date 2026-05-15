/**
 * Maharani Smart Dairy - Automation Script
 * This script handles:
 * 1. Health Alarms (Notifying about sick cows or IB schedules)
 * 2. Daily Production Summaries
 */

const CONFIG = {
  SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID_HERE', // Replace with your actual ID
  RECIPIENT_EMAIL: 'owner@maharanidairy.com', // Replace with owner's email
  SHEET_NAMES: {
    DATA_SAPI: 'Data_Sapi',
    KESEHATAN: 'Kesehatan',
    PEMERAHAN: 'Pemerahan'
  }
};

/**
 * Sends a daily summary and health alert email.
 * This can be triggered daily using a Time-driven trigger.
 */
function sendDailyReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Get Health Alarms
  const healthAlerts = getHealthAlerts(ss);
  
  // 2. Get Daily Production Summary
  const prodSummary = getProductionSummary(ss);
  
  // 3. Construct Email Body
  let emailBody = "### MAHARANI SMART DAIRY - DAILY REPORT ###\n\n";
  
  emailBody += "--- RINGKASAN PRODUKSI HARI INI ---\n";
  emailBody += `Total Liter: ${prodSummary.totalLiter} L\n`;
  emailBody += `Jumlah Sapi Diperah: ${prodSummary.countSapi}\n\n`;
  
  emailBody += "--- ALARM KESEHATAN ---\n";
  if (healthAlerts.sickCows.length > 0) {
    emailBody += "Sapi Sakit:\n" + healthAlerts.sickCows.join("\n") + "\n";
  } else {
    emailBody += "Tidak ada sapi sakit hari ini.\n";
  }
  
  if (healthAlerts.upcomingIB.length > 0) {
    emailBody += "\nJadwal IB Mendatang:\n" + healthAlerts.upcomingIB.join("\n") + "\n";
  }
  
  // 4. Send Email
  MailApp.sendEmail({
    to: CONFIG.RECIPIENT_EMAIL,
    subject: `Laporan Harian Smart Dairy - ${new Date().toLocaleDateString()}`,
    body: emailBody
  });
  
  console.log("Report sent successfully.");
}

/**
 * Retrieves sick cows and upcoming IB schedules.
 */
function getHealthAlerts(ss) {
  const dataSapiSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.DATA_SAPI);
  const kesehatanSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.KESEHATAN);
  
  const dataSapi = dataSapiSheet.getDataRange().getValues();
  const kesehatan = kesehatanSheet.getDataRange().getValues();
  
  const sickCows = dataSapi
    .filter(row => row[5] === "Sakit") // Assuming Status is in column 6 (index 5)
    .map(row => `- [${row[0]}] ${row[1]}: ${row[6]}`); // Ear Tag, Nama, Keterangan
    
  const today = new Date();
  const upcomingIB = kesehatan
    .filter(row => {
      const actionDate = new Date(row[0]);
      return row[2] === "IB" && actionDate >= today;
    })
    .map(row => `- [${row[1]}] Tanggal: ${row[0].toLocaleDateString()}`);

  return { sickCows, upcomingIB };
}

/**
 * Calculates today's milk production.
 */
function getProductionSummary(ss) {
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.PEMERAHAN);
  const data = sheet.getDataRange().getValues();
  const todayStr = new Date().toLocaleDateString();
  
  let totalLiter = 0;
  let uniqueSapi = new Set();
  
  // Skip header
  for (let i = 1; i < data.length; i++) {
    const rowDate = new Date(data[i][1]).toLocaleDateString();
    if (rowDate === todayStr) {
      totalLiter += parseFloat(data[i][4]) || 0;
      uniqueSapi.add(data[i][2]);
    }
  }
  
  return {
    totalLiter: totalLiter.toFixed(2),
    countSapi: uniqueSapi.size
  };
}
