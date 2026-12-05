#!/usr/bin/env node

/**
 * Script de validación Lighthouse para Codespaces
 * 
 * Uso:
 *   node lighthouse-check.js <URL>
 * 
 * Ejemplo:
 *   node lighthouse-check.js https://codespace-8000.app.github.dev
 */

import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import fs from 'fs';

const url = process.argv[2];

if (!url) {
  console.error('❌ Error: Debes proporcionar una URL');
  console.error('Uso: node lighthouse-check.js <URL>');
  console.error('Ejemplo: node lighthouse-check.js https://localhost:8000');
  process.exit(1);
}

async function runLighthouse() {
  console.log(`\n🔍 Analizando: ${url}\n`);

  let chrome;

  try {
    // Iniciar Chrome
    chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });

    // Ejecutar Lighthouse
    const options = {
      logLevel: 'info',
      output: ['html', 'json'],
      port: chrome.port,
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo']
    };

    const runnerResult = await lighthouse(url, options);

    // Guardar reportes
    const htmlReport = runnerResult.report[0];
    const jsonReport = runnerResult.report[1];

    fs.writeFileSync('./LIGHTHOUSE_REPORT.html', htmlReport);
    fs.writeFileSync('./LIGHTHOUSE_REPORT.json', jsonReport);

    // Parsear JSON para mostrar scores
    const report = JSON.parse(jsonReport);
    if (report.runtimeError) {
      throw new Error(report.runtimeError.message);
    }
    const scores = report.categories;
    if (!scores || Object.values(scores).length === 0 ||
        Object.values(scores).some(category => !Number.isFinite(category.score))) {
      throw new Error('Lighthouse no pudo calcular todas las puntuaciones. Revisa los reportes.');
    }

    console.log('📊 Resultados Lighthouse:\n');
    console.log('┌──────────────────────┬────────┐');
    console.log('│ Categoría            │ Score  │');
    console.log('├──────────────────────┼────────┤');

    let allPass = true;
    for (const [key, category] of Object.entries(scores)) {
      const score = Math.round(category.score * 100);
      const status = score >= 80 ? '✅' : '⚠️';
      if (score < 80) allPass = false;

      console.log(`│ ${key.padEnd(18)} │ ${score.toString().padStart(3)}%  ${status} │`);
    }

    console.log('└──────────────────────┴────────┘');

    if (allPass) {
      console.log('\n✅ ¡Todos los scores están por encima de 80! 🎉');
      console.log('\n📄 Reportes guardados:');
      console.log('   - LIGHTHOUSE_REPORT.html (abre en navegador)');
      console.log('   - LIGHTHOUSE_REPORT.json (datos estructurados)');
    } else {
      console.log('\n⚠️ Algunos scores están por debajo de 80. Revisa el reporte HTML.');
    }

  } catch (error) {
    console.error('❌ Error al ejecutar Lighthouse:', error.message);
    process.exitCode = 1;
  } finally {
    if (chrome) {
      await chrome.kill();
    }
  }
}

runLighthouse();
