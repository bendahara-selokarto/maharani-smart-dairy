/**
 * Maharani Smart Dairy - Telegram Integration
 * This script allows sending alerts directly to a Telegram Chat.
 */

const TELEGRAM_CONFIG = {
  BOT_TOKEN: 'YOUR_TELEGRAM_BOT_TOKEN_HERE', // Get from @BotFather
  CHAT_ID: 'YOUR_CHAT_ID_HERE' // Get using @userinfobot or similar
};

/**
 * Sends a message via Telegram Bot.
 * @param {string} text - The message to send.
 */
function sendTelegramMessage(text) {
  const url = `https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}/sendMessage`;
  const payload = {
    chat_id: TELEGRAM_CONFIG.CHAT_ID,
    text: text,
    parse_mode: 'Markdown'
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  };

  try {
    UrlFetchApp.fetch(url, options);
    console.log("Telegram message sent.");
  } catch (e) {
    console.error("Failed to send Telegram message: " + e.toString());
  }
}

/**
 * Enhanced Daily Report with Telegram Support.
 * Modify the existing sendDailyReport in Smart_Dairy_Automation.gs to call this.
 */
function sendDailyReportWithTelegram() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const healthAlerts = getHealthAlerts(ss);
  const prodSummary = getProductionSummary(ss);
  
  let msg = "*MAHARANI SMART DAIRY - LAPORAN HARIAN*\n\n";
  msg += "🥛 *Produksi Hari Ini*\n";
  msg += `Total: ${prodSummary.totalLiter} L\n`;
  msg += `Sapi: ${prodSummary.countSapi}\n\n`;
  
  msg += "⚠️ *Alarm Kesehatan*\n";
  if (healthAlerts.sickCows.length > 0) {
    msg += "Sapi Sakit:\n" + healthAlerts.sickCows.join("\n") + "\n";
  } else {
    msg += "Semua sapi sehat ✅\n";
  }
  
  if (healthAlerts.upcomingIB.length > 0) {
    msg += "\n📅 *Jadwal IB Mendatang*\n" + healthAlerts.upcomingIB.join("\n");
  }

  sendTelegramMessage(msg);
}
