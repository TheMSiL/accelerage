const selectFields = document.querySelectorAll('.select-field');

selectFields.forEach(select => {
	function updateColor() {
		if (select.value) {
			select.classList.remove('text-chalice');
			select.classList.add('text-primary');
		} else {
			select.classList.remove('text-primary');
			select.classList.add('text-chalice');
		}
	}

	updateColor();

	select.addEventListener('change', updateColor);
});

//table filter item active(Search) toggle

document
	.querySelectorAll('.table-filter_item--search')
	.forEach(searchButton => {
		const searchBox = searchButton.nextElementSibling;
		const searchInput = searchBox?.querySelector('input');

		searchButton.addEventListener('click', () => {
			searchButton.classList.add('hidden');
			searchBox?.classList.remove('hidden');
			searchInput?.focus();
		});

		document.addEventListener('click', e => {
			if (!searchBox?.contains(e.target) && !searchButton.contains(e.target)) {
				searchButton.classList.remove('hidden');
				searchBox?.classList.add('hidden');
			}
		});
	});
//dropdown filter item view

const filterItemView = document.querySelector('.table-filter_item-view');
const dropdownView = filterItemView?.querySelector('.dropdown');
const overlay = document.querySelector('.overlay');
const dropdownViewItems = dropdownView?.querySelectorAll('.dropdown-view_item');
const selectedText = filterItemView?.querySelector('span');

filterItemView?.addEventListener('click', function (event) {
	event.stopPropagation();
	overlay?.classList.toggle('hidden');
	dropdownView?.classList.toggle('block');
	filterItemView?.classList.toggle('z-20');
});

dropdownViewItems?.forEach(item => {
	item.addEventListener('click', function (e) {
		e.stopPropagation();
		dropdownViewItems?.forEach(el => {
			el.classList.remove('active');
			const svg = el.querySelector('svg');
			if (svg) svg.classList.add('hidden');
		});

		this.classList.add('active');
		const svg = this.querySelector('svg');
		if (svg) svg.classList.remove('hidden');

		if (selectedText)
			selectedText.textContent = this.childNodes[0].textContent.trim();

		overlay?.classList.add('hidden'); // Змінено з toggle на add
		dropdownView?.classList.remove('block');
		filterItemView?.classList.remove('z-20');
	});
});

overlay?.addEventListener('click', function () {
	overlay?.classList.add('hidden'); // Змінено з toggle на add
	dropdownView?.classList.remove('block');
	filterItemView?.classList.remove('z-20');
});

document.addEventListener('click', function (event) {
	if (
		!filterItemView?.contains(event.target) &&
		!dropdownView?.contains(event.target)
	) {
		if (dropdownView?.classList.contains('block')) {
			// Перевіряємо, чи відкритий дропдаун
			overlay?.classList.add('hidden'); // Змінено з toggle на add
			dropdownView?.classList.remove('block');
			filterItemView?.classList.remove('z-20');
		}
	}
});

// Date filter dropdown
const filterItemDate = document.querySelector('.table-filter_item-date');
const dropdownDate = filterItemDate?.querySelector('.dropdown');
const dateSelects = dropdownDate?.querySelectorAll('select');
const selectedDateText = filterItemDate?.querySelector('span');
const originalText = selectedDateText?.textContent;

let bothDatesSelected = false;

filterItemDate?.addEventListener('click', function (event) {
	event.stopPropagation();
	if (!event.target.closest('select')) {
		overlay?.classList.toggle('hidden');
		dropdownDate?.classList.toggle('block');
		filterItemDate?.classList.toggle('z-20');

		if (dropdownDate?.classList.contains('block')) {
			filterItemDate?.classList.add('active');
		} else {
			if (!bothDatesSelected) {
				filterItemDate?.classList.remove('active');
				if (selectedDateText && originalText)
					selectedDateText.textContent = originalText;
			}
		}
	}
});

dropdownDate?.addEventListener('click', function (event) {
	event.stopPropagation();
});

function updateSelectedDates() {
	if (dateSelects && dateSelects.length >= 2) {
		const dateFrom = dateSelects[0].options[dateSelects[0].selectedIndex];
		const dateTo = dateSelects[1].options[dateSelects[1].selectedIndex];

		if (dateFrom.value && dateTo.value) {
			if (selectedDateText)
				selectedDateText.textContent = `${dateFrom.textContent} - ${dateTo.textContent}`;
			bothDatesSelected = true;

			overlay?.classList.toggle('hidden');
			dropdownDate?.classList.remove('block');
			filterItemDate?.classList.remove('z-20');
		}
	}
}

dateSelects?.forEach(select => {
	select.addEventListener('change', updateSelectedDates);
});

overlay?.addEventListener('click', function () {
	overlay?.classList.add('hidden'); // Змінено з toggle на add
	dropdownDate?.classList.remove('block');
	filterItemDate?.classList.remove('z-20');
	if (!bothDatesSelected) {
		filterItemDate?.classList.remove('active');
		if (selectedDateText && originalText)
			selectedDateText.textContent = originalText;
	}
});

document.addEventListener('click', function (event) {
	if (
		!filterItemDate?.contains(event.target) &&
		!dropdownDate?.contains(event.target)
	) {
		if (dropdownDate?.classList.contains('block')) {
			// Перевіряємо, чи відкритий дропдаун
			overlay?.classList.add('hidden'); // Змінено з toggle на add
			dropdownDate?.classList.remove('block');
			filterItemDate?.classList.remove('z-20');
			if (!bothDatesSelected) {
				filterItemDate?.classList.remove('active');
				if (selectedDateText && originalText)
					selectedDateText.textContent = originalText;
			}
		}
	}
});

//columns dropdown

const columnsDropdown = document.querySelector('.columns-dropdown');
const indicator = document.querySelector('.scroll-indicator');

columnsDropdown?.addEventListener('scroll', () => {
	let scrollPercent =
		columnsDropdown.scrollTop /
		(columnsDropdown.scrollHeight - columnsDropdown.clientHeight);
	let move = scrollPercent * 100; // Процент прокрутки

	if (indicator) indicator.style.transform = `translateY(${move}px)`;
});

// Get all checkboxes and the "Show all" checkbox
const checkboxes = document.querySelectorAll(
	'.columns-dropdown_item .custom-checkbox'
);
const showAllCheckbox = document.querySelector(
	'.columns-dropdown_item:first-child .custom-checkbox'
);
const counterElement = document.getElementById('columns-num');
const columnsFilterItem = document.querySelector('.table-filter_item-columns');
const columnDropdown = columnsFilterItem?.querySelector('.dropdown');

// Function to update counter
function updateCounter() {
	// Count all checked checkboxes except the "Show all" checkbox
	const checkedCount = [...checkboxes].filter((checkbox, index) => {
		return index !== 0 && checkbox.classList.contains('checked');
	}).length;

	// Update counter text
	if (counterElement) counterElement.textContent = checkedCount;

	// Show/hide counter element
	if (checkedCount > 0) {
		counterElement?.classList.remove('hidden');
	} else {
		counterElement?.classList.add('hidden');
	}

	return checkedCount; // Return the count for use elsewhere
}

// Function to handle dropdown closure
function closeDropdown() {
	columnDropdown?.classList.remove('block');
	overlay?.classList.add('hidden'); // Змінено з toggle на add
	columnsFilterItem?.classList.remove('z-20');
	columnsFilterItem?.classList.toggle('active');
	const selectedCount = updateCounter();
	if (selectedCount === 0) {
		columnsFilterItem?.classList.remove('active');
	}
}

// Handle individual checkbox clicks
checkboxes.forEach((checkbox, index) => {
	checkbox.addEventListener('click', event => {
		event.stopPropagation();

		// If this is the "Show all" checkbox
		if (index === 0) {
			const isChecked = !checkbox.classList.contains('checked');

			// Toggle the "Show all" checkbox
			checkbox.classList.toggle('checked');

			// Set all other checkboxes to the same state
			checkboxes.forEach((cb, cbIndex) => {
				if (cbIndex !== 0) {
					if (isChecked) {
						cb.classList.add('checked');
					} else {
						cb.classList.remove('checked');
					}
				}
			});
		} else {
			// Toggle the clicked checkbox
			checkbox.classList.toggle('checked');

			// Check if all individual checkboxes are checked
			const allIndividualChecked = [...checkboxes]
				.slice(1)
				.every(cb => cb.classList.contains('checked'));

			// Update "Show all" checkbox accordingly
			if (allIndividualChecked) {
				showAllCheckbox?.classList.add('checked');
			} else {
				showAllCheckbox?.classList.remove('checked');
			}
		}

		// Update the counter
		updateCounter();
	});
});

// Toggle dropdown when clicking on the columns filter
columnsFilterItem?.addEventListener('click', function (event) {
	event.stopPropagation();
	overlay?.classList.toggle('hidden');
	columnDropdown?.classList.toggle('block');
	columnsFilterItem?.classList.toggle('z-20');
});

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
	if (
		!columnsFilterItem?.contains(event.target) &&
		!columnDropdown?.contains(event.target)
	) {
		if (columnDropdown?.classList.contains('block')) {
			// Перевіряємо, чи відкритий дропдаун
			closeDropdown();
		}
	}
});

// Prevent dropdown from closing when clicking inside it
columnDropdown?.addEventListener('click', function (event) {
	event.stopPropagation();
});

// Initialize counter on page load
updateCounter();

//filter dropdown

// Get filter elements
const filterItem = document.querySelector('.table-filter_item-filter');
const filterDropdown = filterItem?.querySelector('.dropdown');
const filterSelects = filterDropdown?.querySelectorAll('select');
const filterCounterElement = document.getElementById('filter-num');

// Function to count and update selected filters
function updateFilterCounter() {
	// Count how many selects have a value
	let selectedCount;
	if (filterSelects) {
		selectedCount = [...filterSelects].filter(select => {
			return (
				select.value !== '' && !select.options[select.selectedIndex].disabled
			);
		}).length;
	}

	// Update counter text
	if (filterCounterElement) {
		filterCounterElement.textContent = selectedCount;

		// Show/hide counter element
		if (selectedCount > 0) {
			filterCounterElement.classList.remove('hidden');
			filterItem?.classList.add('active');
		} else {
			filterCounterElement.classList.add('hidden');
			filterItem?.classList.remove('active');
		}

		return selectedCount;
	}
}

// Function to handle filter dropdown state
function toggleFilterDropdown(event) {
	event.stopPropagation();
	overlay?.classList.toggle('hidden');
	filterDropdown?.classList.toggle('block');
	filterItem?.classList.toggle('z-20');
}

// Function to close dropdown and update active state
function closeFilterDropdown() {
	filterDropdown?.classList.remove('block');
	overlay?.classList.add('hidden'); // Змінено з toggle на add
	filterItem?.classList.remove('z-20');
	updateFilterCounter();
}

// Toggle dropdown when clicking on the filter item
filterItem?.addEventListener('click', toggleFilterDropdown);

// Close dropdown when clicking outside
document.addEventListener('click', function (event) {
	if (filterDropdown?.classList.contains('block')) {
		// Перевіряємо, чи відкритий дропдаун
		closeFilterDropdown();
	}
});

// Prevent dropdown from closing when clicking inside it
filterDropdown?.addEventListener('click', function (event) {
	event.stopPropagation();
});

// Update counter and active state when select options change
filterSelects?.forEach(select => {
	select.addEventListener('change', updateFilterCounter);
});

// Initialize counter and active state on page load
updateFilterCounter();

// Select status dropdown elements
const statusFilterItem = document.querySelector('.table-filter_item-status');
const statusDropdown = statusFilterItem?.querySelector('.dropdown');
const statusCheckboxes = document.querySelectorAll(
	'.status-dropdown-item .custom-checkbox'
);
const statusShowAllCheckbox = document.querySelector(
	'.status-dropdown-item:first-child .custom-checkbox'
);
const statusCounterElement = document.getElementById('status-num');

// Function to update the status counter
function updateStatusCounter() {
	// Count checked checkboxes except "Show all"
	const checkedCount = [...statusCheckboxes].filter((checkbox, index) => {
		return index !== 0 && checkbox.classList.contains('checked');
	}).length;

	// Update counter text
	if (statusCounterElement) {
		statusCounterElement.textContent = checkedCount;

		// Show/hide counter element
		if (checkedCount > 0) {
			statusCounterElement.classList.remove('hidden');
			statusFilterItem?.classList.add('active');
		} else {
			statusCounterElement.classList.add('hidden');
			statusFilterItem?.classList.remove('active');
		}

		return checkedCount;
	}
}

// Function to close the status dropdown
function closeStatusDropdown() {
	statusDropdown?.classList.remove('block');
	overlay?.classList.add('hidden'); // Змінено з toggle на add
	statusFilterItem?.classList.remove('z-20');
	const selectedCount = updateStatusCounter();
	if (selectedCount === 0) {
		statusFilterItem?.classList.remove('active');
	}
}

// Toggle dropdown visibility when clicking on the status filter item
statusFilterItem?.addEventListener('click', event => {
	if (!event.target.closest('.status-dropdown-item')) {
		statusDropdown?.classList.toggle('block');
		overlay?.classList.toggle('hidden');
		statusFilterItem?.classList.toggle('z-20');
	}
});

// Close dropdown when clicking outside
document.addEventListener('click', event => {
	if (
		statusDropdown?.classList.contains('block') &&
		!event.target.closest('.table-filter_item-status') &&
		!event.target.closest('.status-dropdown-item')
	) {
		closeStatusDropdown();
	}
});

// Handle individual checkbox clicks
statusCheckboxes.forEach((checkbox, index) => {
	checkbox.addEventListener('click', event => {
		event.stopPropagation();

		// If this is the "Show all" checkbox
		if (index === 0) {
			const isChecked = !checkbox.classList.contains('checked');

			// Toggle the "Show all" checkbox
			checkbox.classList.toggle('checked');

			// Set all other checkboxes to the same state
			statusCheckboxes.forEach((cb, cbIndex) => {
				if (cbIndex !== 0) {
					if (isChecked) {
						cb.classList.add('checked');
					} else {
						cb.classList.remove('checked');
					}
				}
			});
		} else {
			// Toggle the clicked checkbox
			checkbox.classList.toggle('checked');

			// Check if all individual checkboxes are checked
			const allIndividualChecked = [...statusCheckboxes]
				.slice(1)
				.every(cb => cb.classList.contains('checked'));

			// Update "Show all" checkbox accordingly
			if (allIndividualChecked) {
				statusShowAllCheckbox?.classList.add('checked');
			} else {
				statusShowAllCheckbox?.classList.remove('checked');
			}
		}

		// Update the counter
		updateStatusCounter();
	});
});

// Initialize counter
updateStatusCounter();

// header height

function updateHeaderHeight() {
	const header = document.querySelector('.header');
	if (header) {
		document.documentElement.style.setProperty(
			'--header-height',
			`${header.offsetHeight}px`
		);
	}
}

// Вызываем функцию при загрузке и при изменении размера окна
window.addEventListener('load', updateHeaderHeight);
window.addEventListener('resize', updateHeaderHeight);

//table info

const btnsRefunds = document.querySelectorAll('.btn-refund');
const btnsTransInfo = document.querySelectorAll('.btn-trans-info');
const btnsCustomerInfo = document.querySelectorAll('.btn-customer_info');
const btnsAccEdit = document.querySelectorAll('.btn-edit_acc');
const btnsSubSettings = document.querySelectorAll('.btn-sub_settings');
const btnsSubInfo = document.querySelectorAll('.btn-sub_info');
const refundsWrapper = document.querySelector('.refunds');
const TransInfoWrapper = document.querySelector('.transaction-info');
const CustomerInfoWrapper = document.querySelector('.customer-info');
const AccEditInfoWrapper = document.querySelector('.accEdit-info');
const SubInfoWrapper = document.querySelector('.sub-info');
const SubSettingsWrapper = document.querySelector('.sub-settings');

const closeRefunds = document.getElementById('close_refunds');
const closeTransInfo = document.getElementById('close_transaction-info');
const closeSubInfo = document.getElementById('close_sub-info');
const closeSubSettings = document.getElementById('close_SubSettings');
const closeCustomerInfo = document.getElementById('close_customer-info');
const closeAccEdit = document.getElementById('close_accEdit');

btnsRefunds?.forEach(btn =>
	btn.addEventListener('click', () => {
		refundsWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

btnsTransInfo?.forEach(btn =>
	btn.addEventListener('click', () => {
		TransInfoWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

btnsCustomerInfo?.forEach(btn =>
	btn.addEventListener('click', () => {
		CustomerInfoWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

btnsAccEdit?.forEach(btn =>
	btn.addEventListener('click', () => {
		AccEditInfoWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

btnsSubInfo?.forEach(btn =>
	btn.addEventListener('click', () => {
		SubInfoWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

btnsSubSettings?.forEach(btn =>
	btn.addEventListener('click', () => {
		SubSettingsWrapper?.classList.toggle('hidden');
		overlay?.classList.toggle('hidden');
	})
);

closeTransInfo?.addEventListener('click', () => {
	TransInfoWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

closeRefunds?.addEventListener('click', () => {
	refundsWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

closeCustomerInfo?.addEventListener('click', () => {
	CustomerInfoWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

closeAccEdit?.addEventListener('click', () => {
	AccEditInfoWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

closeSubInfo?.addEventListener('click', () => {
	SubInfoWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

closeSubSettings?.addEventListener('click', () => {
	SubSettingsWrapper?.classList.toggle('hidden');
	overlay?.classList.toggle('hidden');
});

const openAccDropdown = document.getElementById('open_accDropdown');
const accDropdown = document.querySelector('.dropdown-acc');

openAccDropdown?.addEventListener('click', () => {
	accDropdown?.classList.toggle('hidden');
});
