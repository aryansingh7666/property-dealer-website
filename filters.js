// Property Filtering Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Comparison Tool Logic
    const maxCompare = 3;
    let selectedForCompare = JSON.parse(localStorage.getItem('luxury_compare') || '[]');
    
    const compareCheckboxes = document.querySelectorAll('.compare-cb');
    const compareBar = document.getElementById('compare-sticky-bar');
    const compareCount = document.getElementById('compare-count');
    const compareList = document.getElementById('compare-list');

    function updateCompareUI() {
        if (!compareBar) return;

        // Checkboxes state
        compareCheckboxes.forEach(cb => {
            const id = cb.getAttribute('data-id');
            const isChecked = selectedForCompare.some(p => p.id === id);
            cb.checked = isChecked;
            
            // Disable if max reached and not checked
            if (selectedForCompare.length >= maxCompare && !isChecked) {
                cb.disabled = true;
                cb.parentElement.classList.add('opacity-50', 'cursor-not-allowed');
            } else {
                cb.disabled = false;
                cb.parentElement.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        });

        // Sticky Bar state
        if (selectedForCompare.length > 0) {
            compareBar.classList.remove('translate-y-full');
            compareCount.innerText = `${selectedForCompare.length} / ${maxCompare}`;
            
            // Render list
            compareList.innerHTML = '';
            selectedForCompare.forEach(prop => {
                compareList.innerHTML += `
                    <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded text-sm text-white">
                        <span class="truncate max-w-[100px]">${prop.title}</span>
                        <button onclick="removeCompareItem('${prop.id}')" class="text-gray-300 hover:text-white material-symbols-outlined text-[16px]">close</button>
                    </div>
                `;
            });
        } else {
            compareBar.classList.add('translate-y-full');
        }
    }

    // Export function to global scope to be called from inline onclick
    window.removeCompareItem = function(id) {
        selectedForCompare = selectedForCompare.filter(p => p.id !== id);
        localStorage.setItem('luxury_compare', JSON.stringify(selectedForCompare));
        updateCompareUI();
    };

    if (compareCheckboxes) {
        compareCheckboxes.forEach(cb => {
            cb.addEventListener('change', (e) => {
                const id = cb.getAttribute('data-id');
                const card = cb.closest('.property-card');
                
                if (cb.checked) {
                    if (selectedForCompare.length >= maxCompare) {
                        e.preventDefault();
                        cb.checked = false;
                        alert('You can only compare up to 3 properties.');
                        return;
                    }
                    // Add property
                    selectedForCompare.push({
                        id: id,
                        title: card.getAttribute('data-title'),
                        price: card.getAttribute('data-price-str'),
                        location: card.getAttribute('data-location-str'),
                        bhk: card.getAttribute('data-bhk'),
                        type: card.getAttribute('data-type'),
                        area: card.getAttribute('data-area'),
                        image: card.getAttribute('data-image')
                    });
                } else {
                    // Remove property
                    selectedForCompare = selectedForCompare.filter(p => p.id !== id);
                }
                
                localStorage.setItem('luxury_compare', JSON.stringify(selectedForCompare));
                updateCompareUI();
            });
        });
        
        // Initial setup
        updateCompareUI();
    }

    // 2. Smart Filtering Logic (CHANGE 10)
    const propCards = document.querySelectorAll('.property-card');
    const filterBudget = document.getElementById('filter-budget');
    const filterType = document.getElementById('filter-type');
    const filterLocation = document.getElementById('filter-location');
    const clearBtn = document.getElementById('clear-filters-btn');
    const countDisplay = document.getElementById('result-count');
    
    if (filterBudget && propCards.length > 0) {

        function applyFilters() {
            const bVal = filterBudget.value;
            const tVal = filterType.value;
            const lVal = filterLocation.value;

            let visibleCount = 0;

            propCards.forEach(card => {
                const pType = card.getAttribute('data-type');
                const pPrice = parseFloat(card.getAttribute('data-price')); // in Cr
                const pLoc = card.getAttribute('data-location-str');

                // Check Type
                const matchType = !tVal || pType === tVal || pType.includes(tVal) || (tVal === 'Flat' && pType === 'Flats') || (tVal === 'Villa' && pType === 'Villas');
                
                // Check Budget
                let matchBudget = true;
                if(bVal === "Under 50 Lakhs") matchBudget = pPrice < 0.5;
                else if(bVal === "50L to 1 Cr") matchBudget = pPrice >= 0.5 && pPrice <= 1;
                else if(bVal === "1 Cr to 2 Cr") matchBudget = pPrice > 1 && pPrice <= 2;
                else if(bVal === "Above 2 Cr") matchBudget = pPrice > 2;

                // Check Location
                const matchLoc = !lVal || pLoc.includes(lVal);

                if (matchType && matchBudget && matchLoc) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (countDisplay) {
                countDisplay.innerText = visibleCount;
            }
        }

        filterBudget.addEventListener('change', applyFilters);
        filterType.addEventListener('change', applyFilters);
        filterLocation.addEventListener('change', applyFilters);

        if(clearBtn) {
            clearBtn.addEventListener('click', (e) => {
                e.preventDefault();
                filterBudget.value = "";
                filterType.value = "";
                filterLocation.value = "";
                applyFilters();
            });
        }
        
        // Initial setup
        applyFilters();
    }
});
