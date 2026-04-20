/* =============================================
   SAP P2P SIMULATOR — JAVASCRIPT
   ============================================= */

// ---- STATE ----
var currentStep = 0;
var completedSteps = [];
var docNums = { pr: '', po: '', gr: '', inv: '' };

var stepData = [
  { name: 'Purchase Requisition',     tcode: 'ME51N',      docType: 'PR'  },
  { name: 'PR Release / Approval',    tcode: 'ME54N',      docType: 'Approval' },
  { name: 'Request for Quotation',    tcode: 'ME41 / ME49', docType: 'RFQ' },
  { name: 'Purchase Order',           tcode: 'ME21N',      docType: 'PO'  },
  { name: 'Goods Receipt',            tcode: 'MIGO',       docType: 'GR'  },
  { name: 'Invoice Verification',     tcode: 'MIRO',       docType: 'LIV' }
];

// ---- UTILITIES ----
function randDocNum(prefix, min, max) {
  var num = Math.floor(Math.random() * (max - min)) + min;
  return prefix + num;
}

function formatINR(amount) {
  return '₹ ' + amount.toLocaleString('en-IN', { minimumFractionDigits: 0 });
}

// ---- NAVIGATION ----
function goStep(n) {
  // hide all pages
  document.querySelectorAll('.step-page').forEach(function (page) {
    page.classList.remove('active-page');
  });
  // show target page
  document.getElementById('page' + n).classList.add('active-page');

  // update nav buttons
  document.querySelectorAll('.step-btn').forEach(function (btn, i) {
    btn.classList.remove('active', 'done');
    if (completedSteps.indexOf(i) > -1) {
      btn.classList.add('done');
    }
    if (i === n) {
      btn.classList.add('active');
    }
  });

  currentStep = n;
  // scroll to top of content
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- SAVE / ADVANCE ----
function saveStep(n) {
  // Step-specific logic
  if (n === 0) {
    // Generate PR doc number
    docNums.pr = randDocNum('100001', 2000, 9999);
    document.getElementById('prDocNum').textContent = docNums.pr;

    // Pass PR values forward
    var qty      = parseInt(document.getElementById('qty').value) || 100;
    var uom      = document.getElementById('uom').value || 'KG';
    var matdesc  = document.getElementById('matdesc').value || 'Steel Pipes (25mm)';
    var estValue = qty * 450;

    document.getElementById('prValue').textContent = formatINR(estValue);
    document.getElementById('poMat').textContent   = matdesc;
    document.getElementById('poQty').textContent   = qty + ' ' + uom;

    // Pass delivery date to PO
    var deldate = document.getElementById('deldate').value;
    if (deldate) {
      var d = new Date(deldate);
      var options = { day: '2-digit', month: 'short', year: 'numeric' };
      document.getElementById('poDate').textContent = d.toLocaleDateString('en-IN', options);
    }
  }

  if (n === 3) {
    // Generate PO doc number
    docNums.po = randDocNum('450001', 1000, 9999);
    document.getElementById('poDocNum').textContent = docNums.po;
  }

  if (n === 4) {
    // Generate GR doc number
    docNums.gr = randDocNum('500001', 2000, 9999);
  }

  if (n === 5) {
    // Generate Invoice doc number
    docNums.inv = randDocNum('510001', 3000, 9999);
  }

  // Mark step as complete
  if (completedSteps.indexOf(n) === -1) {
    completedSteps.push(n);
  }

  // Move to next step
  if (n < 6) {
    goStep(n + 1);
    if (n + 1 === 6) {
      buildSummary();
    }
  }
}

// ---- BUILD SUMMARY TABLE ----
function buildSummary() {
  var docs = [docNums.pr, '—', '—', docNums.po, docNums.gr, docNums.inv];
  var list = document.getElementById('summaryList');
  list.innerHTML = '';

  stepData.forEach(function (step, i) {
    var item = document.createElement('div');
    item.className = 'flow-item';

    var docDisplay = (docs[i] && docs[i] !== '—')
      ? '<span class="flow-doc">Doc No: ' + docs[i] + '</span>'
      : '<span class="flow-doc">—</span>';

    item.innerHTML =
      '<div class="flow-step-num">' + (i + 1) + '</div>' +
      '<div class="flow-name">' +
        step.name +
        '<span class="badge badge-blue">' + step.tcode + '</span>' +
      '</div>' +
      docDisplay +
      '<div class="flow-status">✓ Done</div>';

    list.appendChild(item);
  });
}

// ---- RESET ----
function resetAll() {
  completedSteps = [];
  docNums = { pr: '', po: '', gr: '', inv: '' };

  // Reset doc display fields
  var prDocEl = document.getElementById('prDocNum');
  var poDocEl = document.getElementById('poDocNum');
  if (prDocEl) prDocEl.textContent = '—';
  if (poDocEl) poDocEl.textContent = '—';

  // Clear summary
  var summaryList = document.getElementById('summaryList');
  if (summaryList) summaryList.innerHTML = '';

  goStep(0);
}
