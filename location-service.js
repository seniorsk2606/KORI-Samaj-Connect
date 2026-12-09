// location.js - Kori Samaj India
// Data Source: pincode_IN.json
// Format: State -> District -> City/Village -> Pincode
// Example: "Andaman And Nicobar islands" -> "Nicobar" -> "Campbelbay" : 744302

window.KsiLocation = (function () {
  var PIN_TREE = null;
  var PIN_REVERSE = {};
  var isLoaded = false;
  var loadPromise = null;

  // File ko ek hi baar load karo
  function loadPinData() {
    if (isLoaded) return Promise.resolve(PIN_TREE);
    if (loadPromise) return loadPromise;

    loadPromise = fetch('pincode_IN.json')
      .then(function (res) {
        if (!res.ok) throw new Error('pincode_IN.json not found');
        return res.json();
      })
      .then(function (json) {
        PIN_TREE = json || {};

        // Reverse index - Pincode se State/District/City dhoondhne ke liye
        // Ek pincode par kai gaon ho sakte hain, jaise 744303 par Champin, Chowra, Nancowrie
        Object.keys(PIN_TREE).forEach(function (state) {
          var districts = PIN_TREE[state] || {};
          Object.keys(districts).forEach(function (district) {
            var places = districts[district] || {};
            Object.keys(places).forEach(function (place) {
              var _v = places[place];
var pin = String(_v && typeof _v === 'object' ? (_v.pincode || _v.pin || _v.PIN || '') : _v).replace(/\D/g, '').slice(0, 6);
if (pin.length !== 6) return;
              if (!PIN_REVERSE[pin]) PIN_REVERSE[pin] = [];
              PIN_REVERSE[pin].push({
                pin: pin,
                state: state,
                district: district,
                city: place,
                tahsil: district,
                gram: place
              });
            });
          });
        });

        isLoaded = true;
        return PIN_TREE;
      })
      .catch(function (e) {
        console.log('pincode_IN.json load nahi hua', e);
        PIN_TREE = {};
        isLoaded = true;
        return PIN_TREE;
      });

    return loadPromise;
  }

  function getAll() {
    return PIN_TREE || {};
  }

  // State list
  function getStates() {
    if (!PIN_TREE) return [];
    return Object.keys(PIN_TREE).sort();
  }

  // District list - State ke andar
  function getDistricts(state) {
    if (!PIN_TREE || !PIN_TREE[state]) return [];
    return Object.keys(PIN_TREE[state]).sort();
  }

  // City list - District ke andar
  function getCities(state, district) {
    if (!PIN_TREE || !PIN_TREE[state] || !PIN_TREE[state][district]) return [];
    return Object.keys(PIN_TREE[state][district]).sort();
  }

  // Tahsil - is file me alag Tahsil nahi hai, District hi Tahsil hai
  function getTahsils(state, district, city) {
    if (!state || !district) return [];
    return [district];
  }

  // Gram / Locality - is file me City hi Gram hai
  function getGrams(state, district, city, tahsil) {
    return getCities(state, district);
  }

  // State + District + City select karne par Pincode nikalo
  function getPin(state, district, place) {
    if (!PIN_TREE || !PIN_TREE[state] || !PIN_TREE[state][district]) return '';
    var _v2 = PIN_TREE[state][district][place];
return String(_v2 && typeof _v2 === 'object' ? (_v2.pincode || _v2.pin || _v2.PIN || '') : _v2).replace(/\D/g, '').slice(0, 6);
  }

  // Pincode daalo -> State / District / City / Gram auto-fill
  async function lookupPin(pin) {
    if (!isLoaded) await loadPinData();
    var clean = String(pin || '').replace(/\D/g, '').slice(0, 6);
    if (clean.length !== 6) return null;
    var list = PIN_REVERSE[clean];
    if (!list || !list.length) return null;
    return list[0];
  }

  // Ek pincode par saare gaon chahiye hon to - jaise 744303
  function lookupPinAll(pin) {
    var clean = String(pin || '').replace(/\D/g, '').slice(0, 6);
    return PIN_REVERSE[clean] || [];
  }

  // Naam se search - jaise "Jhansi" likha to uske saare pincode
  async function searchByPlaceName(placeName) {
    if (!isLoaded) await loadPinData();
    var q = String(placeName || '').trim().toLowerCase();
    if (q.length < 3) return [];
    var out = [];
    Object.keys(PIN_TREE).forEach(function (state) {
      var districts = PIN_TREE[state] || {};
      Object.keys(districts).forEach(function (district) {
        var places = districts[district] || {};
        Object.keys(places).forEach(function (place) {
          if (place.toLowerCase().indexOf(q) !== -1) {
            out.push({
              pin: String(places[place]),
              state: state,
              district: district,
              city: place,
              tahsil: district,
              gram: place
            });
          }
        });
      });
    });
    return out.slice(0, 50);
  }

  // File load hote hi auto-load kar do, taaki dropdown turant chale
  loadPinData();

  return {
    getAll: getAll,
    getStates: getStates,
    getDistricts: getDistricts,
    getCities: getCities,
    getTahsils: getTahsils,
    getGrams: getGrams,
    getPin: getPin,
    lookupPin: lookupPin,
    lookupPinAll: lookupPinAll,
    searchByPlaceName: searchByPlaceName,
    loadPinData: loadPinData
  };
})();
