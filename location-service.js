window.KsiLocation = (function () {
  function getAll() {
    var st = window.KsiStore.get();
    return (st && st.locations) ? st.locations : [];
  }

  function uniqueValues(list, key, filters) {
    var seen = {};
    var out = [];
    list.forEach(function (row) {
      var match = true;
      Object.keys(filters || {}).forEach(function (fk) {
        if (filters[fk] && row[fk] !== filters[fk]) match = false;
      });
      if (match && row[key] && !seen[row[key]]) {
        seen[row[key]] = true;
        out.push(row[key]);
      }
    });
    return out.sort();
  }

  function getStates() { return uniqueValues(getAll(), 'state', {}); }
  function getDistricts(state) { return uniqueValues(getAll(), 'district', { state: state }); }
  function getCities(state, district) { return uniqueValues(getAll(), 'city', { state: state, district: district }); }
  function getTahsils(state, district, city) { return uniqueValues(getAll(), 'tahsil', { state: state, district: district, city: city }); }
  function getGrams(state, district, city, tahsil) { return uniqueValues(getAll(), 'gram', { state: state, district: district, city: city, tahsil: tahsil }); }

  async function lookupPin(pin) {
    var clean = String(pin || '').replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) return null;

    var list = getAll();
    var cached = list.find(function (r) { return r.pin === clean; });
    if (cached) return cached;

    try {
      var res = await fetch('https://api.postalpincode.in/pincode/' + clean);
      if (res.ok) {
        var data = await res.json();
        if (Array.isArray(data) && data[0] && data[0].Status === 'Success' && data[0].PostOffice && data[0].PostOffice.length > 0) {
          var po = data[0].PostOffice[0];
          var entry = {
            pin: clean,
            state: po.State || '',
            district: po.District || '',
            city: po.Region || po.Division || po.District || '',
            tahsil: po.Block || po.Taluk || po.District || '',
            gram: po.Name || ''
          };
          var st = window.KsiStore.get();
          st.locations.push(entry);
          window.KsiStore.persist();
          return entry;
        }
      }
    } catch (e) {
      // Offline or blocked — fall back gracefully
    }
    return null;
  }

  return {
    getAll: getAll,
    getStates: getStates,
    getDistricts: getDistricts,
    getCities: getCities,
    getTahsils: getTahsils,
    getGrams: getGrams,
    lookupPin: lookupPin
  };
})();
