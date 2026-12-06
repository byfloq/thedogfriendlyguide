(() => {
  const t=window.TdfgMapText||((key)=>key);
  const reportFailure=()=>{const message={type:'tdfg:map-error'};if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(message));else if(window.parent!==window)window.parent.postMessage(message,'*');};
  window.addEventListener('error',event=>{if(event.error)reportFailure();});
  const cityId = new URLSearchParams(location.search).get('city') || 'paris';
  const cityConfig = window.TdfgCityMap.cities[cityId];
  const isParis = cityId === 'paris';
  const searchUI210 = new URLSearchParams(location.search).get('app')==='1' && new URLSearchParams(location.search).get('searchUI')==='210';
  const parkObjects240 = document.body.classList.contains('embed-mode') && new URLSearchParams(location.search).get('markers')==='240';
  const densityMap239 = document.body.classList.contains('embed-mode') && (parkObjects240 || new URLSearchParams(location.search).get('markers')==='239');
  if(densityMap239)document.body.classList.add('map-density239');
  if(parkObjects240)document.body.classList.add('map-park-objects240');
  let filterKeys210 = null;
  const edition20 = new URLSearchParams(location.search).get('edition') === '20';
  let activeCityBoundary20 = null, fullCityBounds20 = null;
  const cityLabel = cityConfig?.label || cityId;
  const mapElement = document.getElementById('paris-map');
  const rail = document.getElementById('place-rail');
  const count = document.getElementById('visible-count');
  const status = document.getElementById('map-status');
  const setup = document.getElementById('google-map-setup');
  const categoryNames = { cafe: 'Café', restaurant: 'Restaurant', shop: cityId === 'vienna' ? 'Shop' : 'Dog shop', hotel: 'Hotel', walk: 'Park', grooming: 'Dog grooming' };
  const markerKind = place => window.TdfgMapMarkers.kind(place);
  const categoryIcons = {
    cafe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h11v5.5A4.5 4.5 0 0 1 11.5 18h-2A4.5 4.5 0 0 1 5 13.5V8Zm11 2h1.5a2.5 2.5 0 0 1 0 5H16M7 5.5c0-1 1-1 1-2M11 5.5c0-1 1-1 1-2M4 20h14"/></svg>',
    restaurant: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7M4.5 3v4.5A2.5 2.5 0 0 0 7 10a2.5 2.5 0 0 0 2.5-2.5V3M7 10v11M15 3v18M15 3c3 2 4.5 5.5 2.5 9H15"/></svg>',
    shop: '<svg class="paw-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="8.4" r="2"/><circle cx="10.2" cy="5.7" r="2"/><circle cx="14.2" cy="5.7" r="2"/><circle cx="17.7" cy="8.6" r="2"/><path d="M12.1 10.4c-3.2 0-6.1 3.1-6.1 5.9 0 2 1.5 3.2 3.4 3.2 1 0 1.8-.5 2.7-.5.9 0 1.7.5 2.7.5 1.9 0 3.4-1.2 3.4-3.2 0-2.8-2.9-5.9-6.1-5.9Z"/></svg>',
    hotel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V5h14v16M3 21h18M8 9h2m4 0h2m-8 4h2m4 0h2M10 21v-4h4v4"/></svg>'
  };
  categoryIcons.walk='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 6 11h3l-5 7h6v4h4v-4h6l-5-7h3L12 3Z"/></svg>';
  Object.assign(categoryIcons,window.TdfgMapMarkers.icons);
  if(edition20)categoryIcons.hotel='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2 21 21m-3-3 3-3m-6 0 3-3"/></svg>';
  const landmarks = [
    { name: 'Eiffel Tower', coordinates: [2.2945, 48.8584], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path d="M14.7 2h2.6l.5 3h-1l1.5 7.1h2.1v2.4h-1.6l1.2 5.2h2.5v2.4h-2l3.8 7.9h-5.1l-1.1-3.2h-4.2L12.8 30H7.7l3.8-7.9h-2v-2.4H12l1.2-5.2h-1.6v-2.4h2.1L15.2 5h-1l.5-3Zm.1 20.1-.4 2h3.2l-.4-2h-2.4Zm.6-7.6-.5 5.2h2.2l-.5-5.2h-1.2Z"/></svg>' },
    { name: 'Arc de Triomphe', coordinates: [2.2950, 48.8738], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path fill-rule="evenodd" d="M5 5h22v25h-7.2V19.2a3.8 3.8 0 0 0-7.6 0V30H5V5Zm2.2-3h17.6v2H7.2V2ZM3 30h26v2H3v-2Zm5-21h16v2H8V9Zm1.2 4.5h3v2h-3v-2Zm10.6 0h3v2h-3v-2Z"/></svg>' },
    { name: 'Musée du Louvre', coordinates: [2.3376, 48.8606], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path d="M16 2 30 9v2H2V9L16 2ZM4 13h3v12H4V13Zm7 0h3v12h-3V13Zm7 0h3v12h-3V13Zm7 0h3v12h-3V13ZM2 27h28v2H2v-2Zm-2 3h32v2H0v-2Z"/></svg>' },
    { name: 'Notre-Dame', coordinates: [2.3499, 48.8530], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path fill-rule="evenodd" d="M5 6h8v5h6V6h8v24h-7v-7a4 4 0 0 0-8 0v7H5V6Zm3-4h2v3H8V2Zm14 0h2v3h-2V2ZM9 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm14 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM16 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>' },
    { name: 'Sacré-Cœur', coordinates: [2.3431, 48.8867], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path d="M15 2h2v3h-2V2Zm1 3c3.1 0 5.6 2.5 5.6 5.6V13h2.6c2.6 0 4.8 2.2 4.8 4.8V30h-8v-7.5a5 5 0 0 0-10 0V30H3V17.8C3 15.2 5.2 13 7.8 13h2.6v-2.4C10.4 7.5 12.9 5 16 5Zm-9 9.5V11H5v4.2l2-.7Zm20 0V11h-2v4.2l2-.7Z"/><path d="M1 30h30v2H1z"/></svg>' },
    { name: 'Palais Garnier', coordinates: [2.3316, 48.8719], icon: '<svg class="landmark-solid" viewBox="0 0 32 32"><path d="M15 1h2v3h-2V1Zm1 3 4 3H12l4-3Zm-8 7 8-4 8 4v3H8v-3Zm-3 4h22v3H5v-3Zm2 4h3v8H7v-8Zm5 0h3v8h-3v-8Zm5 0h3v8h-3v-8Zm5 0h3v8h-3v-8ZM4 28h24v2H4v-2Zm-2 2h28v2H2v-2Z"/></svg>' }
  ];
  const neutralStyle = [
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'landscape', stylers: [{ color: '#f7f4ef' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#d4d0ca' }] },
    { featureType: 'administrative', elementType: 'labels.text.fill', stylers: [{ color: '#69645e' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#e7e3dd' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#8a847d' }] },
    { featureType: 'road.highway', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9e7ec' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#6a9da6' }] },
    { featureType: 'poi.park', stylers: [{ visibility: 'on' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#d5edc6' }] },
    { featureType: 'poi.park', elementType: 'labels', stylers: [{ visibility: 'on' }] },
    { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#67914f' }] },
    { featureType: 'poi.park', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] }
  ];
  let map;
  let places = [];
  let visiblePlaces = [];
  let markers = new Map();
  let selectedKey = null;
  let activeCategory = 'all';
  let activeDistrict = 'all';
  let userLocation = null;
  let activeIntent = 'all';
  let nearMeActive = false;
  let userMarker = null;
  let walkingCircle = null;
  let cityShapes = [];
  let districtShapes = [];
  let parisBounds = null;
  let scrollTimer;
  let appMap = null;
  let activeSearch = '';
  let cityBoundary = null;
  let pendingLocation = null;
  let photoPreviews = {};
  const nativeLocation = new URLSearchParams(location.search).get('nativeLocation') === '1';

  const normaliseCategory = category => category === 'cafes' ? 'cafe' : category;
  const escapeHTML = value => String(value || '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
  const ordinal = number => `${number}${number === 1 ? 'st' : number === 2 ? 'nd' : number === 3 ? 'rd' : 'th'}`;
  const showStatus = message => { status.textContent = t(message); status.classList.add('show'); window.setTimeout(() => status.classList.remove('show'), 3000); };
  const mapShareUrl = () => `${window.location.origin}/paris-map-google-v2.html?city=${encodeURIComponent(cityId)}`;
  const copyMapLink = async () => { try { await navigator.clipboard.writeText(mapShareUrl()); showStatus('Map link copied.'); } catch (error) { showStatus('Copy this page address to share the map.'); } };
  const inviteFriend = async () => { const shareData = { title: 'The Dog Friendly Guide - '+cityLabel, text: 'Explore our favourite dog-friendly places in '+cityLabel+' with me.', url: mapShareUrl() }; if (navigator.share) { try { await navigator.share(shareData); } catch (error) { if (error.name !== 'AbortError') await copyMapLink(); } } else { await copyMapLink(); } };
  const distanceBetween = (a, b) => { const r = degrees => degrees * Math.PI / 180; const dLat = r(b[1] - a[1]); const dLng = r(b[0] - a[0]); const x = Math.sin(dLat / 2) ** 2 + Math.cos(r(a[1])) * Math.cos(r(b[1])) * Math.sin(dLng / 2) ** 2; return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)); };
  const intentMatches = place => {
    const category = normaliseCategory(place.category);
    const words = `${place.name} ${place.meta} ${place.description}`.toLowerCase();
    if (activeIntent === 'coffee') return category === 'cafe';
    if (activeIntent === 'dinner') return category === 'restaurant';
    if (activeIntent === 'quiet') return /quiet|calm|serene|relax|garden|soft|intimate|hotel/.test(words);
    if (activeIntent === 'walk') return true;
    return true;
  };
  const formatDistance = km => km < 1 ? `${Math.round(km * 1000)} m away` : `${km.toFixed(1)} km away`;
  const cardFor = place => { const category = normaliseCategory(place.category); const distance = userLocation ? `<span class="card-distance">${formatDistance(distanceBetween(userLocation, place.coordinates))}</span>` : ''; const image = (appMap ? place.preview : null) || place.images?.[0] || 'assets/places/photo-coming-soon-cafe.svg'; return `<article class="map-card" data-key="${escapeHTML(place.key)}" data-category="${category}" tabindex="0" aria-label="${escapeHTML(t('Show place'))}: ${escapeHTML(place.name)}"><img class="map-card-image" loading="lazy" decoding="async" src="${escapeHTML(image)}" onerror="this.onerror=null;this.src='assets/places/photo-coming-soon-cafe.svg'" alt="${escapeHTML(place.name)} in ${escapeHTML(cityLabel)}"><div class="map-card-copy"><p class="map-card-kicker"><i class="dot ${category}"></i>${t(categoryNames[category])} ${distance}</p><h2>${escapeHTML(place.name)}</h2><p class="map-card-meta">${escapeHTML(place.meta)}</p><p class="map-card-hours">${escapeHTML(place.openingHours || '')}</p><div class="map-card-actions"><a class="primary" href="${escapeHTML(place.mapsUrl)}" target="_blank" rel="noopener">${t('Directions')}</a><a href="${escapeHTML(place.instagram)}" target="_blank" rel="noopener">${category === 'walk' ? t('Park details') : 'Instagram'}</a></div></div></article>`; };

  let HTMLMarker;
  let LandmarkMarker;
  let ParkCluster239;
  const defineHTMLMarker = () => {
    HTMLMarker = class extends google.maps.OverlayView {
      constructor(place) { super(); this.place = place; this.position = new google.maps.LatLng(place.coordinates[1], place.coordinates[0]); this.element = document.createElement('button'); this.element.className = 'google-marker'; this.element.dataset.category = normaliseCategory(place.category); this.element.dataset.markerKind = markerKind(place); this.element.dataset.key = place.key; this.element.type = 'button'; this.element.setAttribute('aria-label', t('Show place')+': '+place.name); this.element.innerHTML = `<span class="marker-shape"><span>${categoryIcons[markerKind(place)]}</span></span><span class="google-marker-label">${escapeHTML(place.name)}</span>`; if(document.body.classList.contains('embed-mode')) {
        const kind=markerKind(place);
        const file=window.TdfgMapMarkers.objectFiles[kind]||({cafe:'coffee.png',shop:'dog.png',hotel:edition20?'key.png':'hotel.png'})[kind];
        if(file){
          // Keep a legible glyph until the small, cached transparent object is ready.
          if(window.TdfgMapMarkers.icons[kind])this.element.classList.add('app-glyph-pin');
          const object=document.createElement('img');object.className='app-pin-object';object.alt='';object.decoding='async';
          object.addEventListener('load',()=>{this.element.classList.remove('app-glyph-pin');this.element.classList.add('app-object-pin');},{once:true});
          object.addEventListener('error',()=>{this.element.classList.remove('app-object-pin');this.element.classList.add('app-glyph-pin');object.remove();},{once:true});
          object.src='assets/app-map/'+file;
          this.element.querySelector('.marker-shape').append(object);
        }else this.element.classList.add('app-glyph-pin');
      } this.element.addEventListener('click', event => { event.stopPropagation(); selectPlace(place.key); }); }
      onAdd() { this.getPanes().overlayMouseTarget.appendChild(this.element); google.maps.OverlayView.preventMapHitsAndGesturesFrom(this.element); }
      draw() { const projection=this.getProjection(); if(!projection)return; const point = projection.fromLatLngToDivPixel(this.position); if (point) { if(appMap){const zoom=map.getZoom()||12;this.element.classList.toggle('app-photo-pin',false);} this.element.style.left = `${point.x}px`; this.element.style.top = `${point.y}px`; } }
      onRemove() { this.element.remove(); }
    };
    LandmarkMarker = class extends google.maps.OverlayView {
      constructor(landmark) { super(); this.position = new google.maps.LatLng(landmark.coordinates[1], landmark.coordinates[0]); this.element = document.createElement('div'); this.element.className = 'landmark-marker'; this.element.innerHTML = `<span>${landmark.icon}</span><strong>${escapeHTML(landmark.name)}</strong>`; }
      onAdd() { this.getPanes().overlayLayer.appendChild(this.element); }
      draw() { const projection=this.getProjection(); if(!projection)return; const point = projection.fromLatLngToDivPixel(this.position); if (point) { this.element.style.left = `${point.x}px`; this.element.style.top = `${point.y}px`; } }
      onRemove() { this.element.remove(); }
    };
    ParkCluster239 = class extends google.maps.OverlayView {
      constructor(entry){
        super();this.position=new google.maps.LatLng(entry.coordinates[1],entry.coordinates[0]);
        this.element=document.createElement('button');this.element.type='button';this.element.className='google-marker park-cluster239';
        this.element.setAttribute('aria-label',t('{count} parks · Zoom in',{count:entry.places.length}));
        if(parkObjects240){
          // Reuse the single-park artwork. Two or three trees signal a group;
          // the small unboxed number gives the exact count, not the tree count.
          const treeCount=Math.min(3,entry.places.length);
          this.element.innerHTML=`<span class="park-grove240" aria-hidden="true">${Array.from({length:treeCount},(_,i)=>`<span class="park-tree240 park-tree240-${i}">${categoryIcons.walk}<img alt="" decoding="async"></span>`).join('')}</span><strong aria-hidden="true">${entry.places.length}</strong>`;
          this.element.querySelectorAll('.park-tree240').forEach(tree=>{
            const image=tree.querySelector('img');
            image.addEventListener('load',()=>tree.classList.add('park-tree-loaded240'),{once:true});
            image.addEventListener('error',()=>image.remove(),{once:true});
            image.src='assets/app-map/'+window.TdfgMapMarkers.objectFiles.walk;
          });
        }else this.element.innerHTML=`${categoryIcons.walk}<strong>${entry.places.length}</strong>`;
        this.element.addEventListener('click',event=>{
          event.stopPropagation();clearSelection();
          const previous=map.getZoom()||12,bounds=new google.maps.LatLngBounds();
          entry.places.forEach(place=>bounds.extend({lat:place.coordinates[1],lng:place.coordinates[0]}));
          map.fitBounds(bounds,appMap?appMap.cameraPadding():55);
          google.maps.event.addListenerOnce(map,'idle',()=>{const zoom=map.getZoom()||previous;if(zoom<=previous)map.setZoom(Math.min(18,previous+2));else if(zoom>18)map.setZoom(18);});
        });
      }
      onAdd(){this.getPanes().overlayMouseTarget.appendChild(this.element);google.maps.OverlayView.preventMapHitsAndGesturesFrom(this.element);}
      draw(){const projection=this.getProjection();if(!projection)return;const p=projection.fromLatLngToDivPixel(this.position);if(p){this.element.style.left=p.x+'px';this.element.style.top=p.y+'px';}}
      onRemove(){this.element.remove();}
    };
  };

  const refreshMarkers239 = () => {
    const bounds=map.getBounds();
    const candidates=densityMap239&&bounds?visiblePlaces.filter(place=>place.key===selectedKey||bounds.contains({lat:place.coordinates[1],lng:place.coordinates[0]})):visiblePlaces;
    const entries=densityMap239?window.TdfgParkClusters239.group(candidates,map.getZoom()||12,selectedKey):candidates.map(place=>({key:place.key,places:[place]}));
    const keys=new Set(entries.map(entry=>entry.key));
    markers.forEach((marker,key)=>{if(!keys.has(key)){marker.setMap(null);markers.delete(key);}});
    entries.forEach(entry=>{
      let marker=markers.get(entry.key);
      if(!marker){marker=entry.places.length>1?new ParkCluster239(entry):new HTMLMarker(entry.places[0]);marker.setMap(map);markers.set(entry.key,marker);}
      marker.element.classList.toggle('active',entry.key===selectedKey);
      marker.element.classList.toggle('is-muted',!!selectedKey&&entry.key!==selectedKey);
      marker.draw();
    });
  };

  const polygonPaths = feature => feature.geometry.type === 'Polygon' ? feature.geometry.coordinates : feature.geometry.coordinates.flat();
  const drawBoundary = async (url, selected = false) => {
    const feature = await fetch(url).then(response => response.json());
    const collection = selected ? districtShapes : cityShapes;
    const bounds = new google.maps.LatLngBounds();
    collection.forEach(shape => shape.setMap(null)); collection.length = 0;
    polygonPaths(feature).forEach(ring => {
      const path = ring.map(([lng, lat]) => ({ lat, lng }));
      path.forEach(point => bounds.extend(point));
      const polygon = new google.maps.Polygon({ map, paths: path, strokeOpacity: 0, fillColor: selected ? '#a76344' : '#f7f2e9', fillOpacity: selected ? .14 : .08, clickable: false });
      const dots = new google.maps.Polyline({ map, path, strokeOpacity: 0, icons: [{ icon: { path: google.maps.SymbolPath.CIRCLE, fillColor: selected ? '#7b3f2d' : '#332f2b', fillOpacity: 1, strokeOpacity: 0, scale: selected ? 2.2 : 1.7 }, offset: '0', repeat: selected ? '10px' : '12px' }], clickable: false });
      collection.push(polygon, dots);
    });
    return bounds;
  };
  const fitVisiblePlaces = () => { if (!visiblePlaces.length) return; const bounds = new google.maps.LatLngBounds(); visiblePlaces.forEach(place => bounds.extend({ lat: place.coordinates[1], lng: place.coordinates[0] })); map.fitBounds(bounds, appMap ? appMap.cameraPadding() : window.innerWidth <= 700 ? 55 : 85); google.maps.event.addListenerOnce(map,'idle',()=>{if(map.getZoom()>16)map.setZoom(16);}); };
  const fitParisBoundary = () => {
    if(densityMap239){
      const padding=appMap?appMap.cameraPadding():{top:0,bottom:0};
      map.setCenter({lat:cityConfig.center[1],lng:cityConfig.center[0]});map.setZoom(13);
      const targetY=(padding.top+mapElement.clientHeight-padding.bottom)/2;
      map.panBy(0,mapElement.clientHeight/2-targetY);return;
    }
    if(edition20&&fullCityBounds20){map.fitBounds(fullCityBounds20,appMap?appMap.cameraPadding():45);return;}
    if(!isParis){fitVisiblePlaces();return;}
    if(appMap){
      // The municipal boundary includes both woods. Fitting that full width on
      // a phone collapses every central venue into one untappable stack.
      const padding=appMap.cameraPadding();
      map.setCenter({lat:48.8655,lng:2.3505});map.setZoom(13);
      const targetY=(padding.top+mapElement.clientHeight-padding.bottom)/2;
      map.panBy(0,mapElement.clientHeight/2-targetY);
      return;
    }
    if (!parisBounds) return fitVisiblePlaces();
    map.fitBounds(parisBounds, window.innerWidth <= 700 ? { top: 150, right: 34, bottom: 52, left: 34 } : { top: 122, right: 72, bottom: 68, left: 72 });
  };
  const clearSelection = () => { selectedKey = null; if(appMap)rail.innerHTML = ""; refreshMarkers239(); rail.classList.remove('has-selection'); document.querySelector('.map-results').classList.remove('has-selection'); markers.forEach(marker => {marker.element.classList.remove('active', 'is-muted');marker.draw();}); rail.querySelectorAll('.map-card').forEach(card => card.classList.remove('active')); if (activeDistrict === 'all') { districtShapes.forEach(shape => shape.setMap(null)); districtShapes = []; } appMap?.update(); };
  const selectPlace = async (key, options = {}) => { const place = visiblePlaces.find(item => item.key === key); if (!place) return; selectedKey = key; if(appMap)rail.innerHTML = cardFor(place); refreshMarkers239(); rail.classList.add('has-selection'); document.querySelector('.map-results').classList.add('has-selection'); markers.forEach((marker, markerKey) => { marker.draw();marker.element.classList.toggle('active', markerKey === key); marker.element.classList.toggle('is-muted', markerKey !== key); }); rail.querySelectorAll('.map-card').forEach(card => card.classList.toggle('active', card.dataset.key === key)); appMap?.update(); if (appMap) {
    const padding = appMap.cameraPadding();
    map.setZoom(Math.max(densityMap239&&markerKind(place)==='walk'?17:15, map.getZoom() || 15));
    map.setCenter({lat:place.coordinates[1], lng:place.coordinates[0]});
    const targetY = (padding.top + mapElement.clientHeight - padding.bottom) / 2;
    map.panBy(0, mapElement.clientHeight / 2 - targetY);
    return;
  } if (isParis && activeDistrict === 'all') { const districtBounds = await drawBoundary(`paris-arrondissements/arr-${String(place.arrondissement).padStart(2, '0')}.geojson`, true); if (options.pan !== false && selectedKey === key) map.fitBounds(districtBounds, { top: 145, right: 95, bottom: 245, left: 95 }); } else if (options.pan !== false) { map.panTo({ lat: place.coordinates[1], lng: place.coordinates[0] }); } };
  const updateDistrict = async () => { districtShapes.forEach(shape => shape.setMap(null)); districtShapes = []; if (!isParis || activeDistrict === 'all') return null; return drawBoundary(`paris-arrondissements/arr-${String(activeDistrict).padStart(2, '0')}.geojson`, true); };
  const render = async (options = {}) => { visiblePlaces = places.filter(place => (!filterKeys210 || filterKeys210.has(place.key) || (isParis && filterKeys210.has('paris-'+place.key))) && (activeCategory === 'all' || normaliseCategory(place.category) === activeCategory) && (activeDistrict === 'all' || String(isParis?place.arrondissement:place.area) === activeDistrict) && (!activeSearch || `${place.name} ${place.meta} ${place.area}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(activeSearch)) && intentMatches(place) && (!nearMeActive || (userLocation && distanceBetween(userLocation, place.coordinates) <= 1.2))).sort((a,b)=>userLocation?distanceBetween(userLocation,a.coordinates)-distanceBetween(userLocation,b.coordinates):0); markers.forEach(marker => marker.setMap(null)); markers.clear(); rail.innerHTML = appMap ? '' : visiblePlaces.map(cardFor).join(''); count.textContent = visiblePlaces.length; clearSelection(); const districtBounds = await updateDistrict(); appMap?.update(); if (nearMeActive && userLocation) { map.setCenter({lat:userLocation[1],lng:userLocation[0]}); map.setZoom(15); } else if (options.fitDistrict && districtBounds) map.fitBounds(districtBounds, appMap ? appMap.cameraPadding() : { top: 150, right: 90, bottom: 100, left: 90 }); else if (options.fitDistrict&&!isParis)fitVisiblePlaces();else if (options.fitAll) fitParisBoundary(); };
  const buildDistrictFilters = () => { const container = document.getElementById('district-filters'); const districts = [...new Set(places.map(place => isParis?place.arrondissement:place.area))].filter(Boolean).sort((a,b)=>isParis?a-b:String(a).localeCompare(String(b))); container.innerHTML = `<button class="active" data-district="all" aria-pressed="true">All districts</button>${districts.map(number => `<button data-district="${escapeHTML(number)}" aria-pressed="false">${isParis?ordinal(number)+' arr.':escapeHTML(number)}</button>`).join('')}`; container.querySelectorAll('button').forEach(button => button.addEventListener('click', () => { activeDistrict = button.dataset.district; container.querySelectorAll('button').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); }); render({ fitDistrict: activeDistrict !== 'all', fitAll: activeDistrict === 'all' }); })); };
  const loadGoogle = key => new Promise((resolve, reject) => {
    const timeout=setTimeout(()=>reject(new Error('Map loading timed out')),20000);
    window.gm_authFailure=()=>{clearTimeout(timeout);reportFailure();reject(new Error('Map authorization failed'));};
    window.initTdfgGoogleMap=()=>{clearTimeout(timeout);resolve();};
    const script=document.createElement('script');script.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&callback=initTdfgGoogleMap&v=weekly&language=${window.TdfgMapLanguage||'en'}`;script.async=true;script.onerror=()=>{clearTimeout(timeout);reject(new Error('Map script unavailable'));};document.head.append(script);
  });
  const initialise = async () => {
    const nearPanel=document.createElement('section');
    nearPanel.className='near-now';
    nearPanel.innerHTML=`<button class="near-now__toggle" type="button" aria-expanded="true"><span>◎</span><b>Near me now</b><small>Within a 15-minute walk</small></button><div class="near-now__choices"><button class="active" type="button" data-intent="all">Anything lovely</button><button type="button" data-intent="coffee">Coffee now</button><button type="button" data-intent="quiet">Somewhere quiet</button><button type="button" data-intent="dinner">Dinner together</button><button type="button" data-intent="walk">A walk nearby</button></div>`;
    document.querySelector('.map-top-panel').insertAdjacentElement('beforebegin',nearPanel);
    document.title=cityLabel+' Map · The Dog Friendly Guide';
    document.querySelector('.map-title strong').textContent=cityLabel;
    document.querySelector('.map-results').setAttribute('aria-label',t('Places')+' · '+cityLabel);
    mapElement.setAttribute('aria-label',t('Map of curated places in {city}',{city:cityLabel}));
    const key = window.TDFG_GOOGLE_MAPS_API_KEY;
    if (!key) { reportFailure(); setup.hidden = false; mapElement.classList.add('google-map-disabled'); nearPanel.querySelector('.near-now__toggle').addEventListener('click',()=>showStatus('The live map needs to finish loading before we can find places near you.')); return; }
    try {
      if(!cityConfig)throw new Error('Unsupported city');
      const readJson = async url => {const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);try{const response=await fetch(url,{signal:controller.signal,cache:'no-cache'});if(!response.ok)throw new Error('Map catalogue unavailable');return await response.json();}finally{clearTimeout(timeout);}};
      const previewPromise=isParis?readJson('app-map-photos.v1.json?v=1').catch(()=>({})):Promise.resolve({});
      const [catalogue,boundary,overrides,boundaries20] = await Promise.all([
        readJson(isParis?'paris-places.json?v=11':'mobile-catalogue.v1.json?map=20261101'),
        isParis&&!edition20?readJson('paris-boundary.geojson').catch(()=>null):Promise.resolve(null),
        isParis?Promise.resolve({}):readJson('verified-venue-coordinates.v1.json?v=1'),
        edition20?readJson('city-boundaries.v20.json').then(v=>v[cityId]):Promise.resolve(null),
        loadGoogle(key)
      ]);cityBoundary=boundary;activeCityBoundary20=boundaries20;
      defineHTMLMarker();
      places = isParis ? catalogue.places.filter(place=>Array.isArray(place.coordinates)&&place.coordinates.every(Number.isFinite)).map((place,index)=>{const cover=place.key==='foret-foret'?(place.images.find(uri=>uri.includes('foret-foret-dog-space'))||place.images[0]):place.images[0];const preview=photoPreviews[place.key];return {...place,photoFeatured:index%4===0,preview:preview?.source===new URL(cover,location.href).href?preview.preview:cover,openingHours:catalogue.openingHours[place.key]};}) : window.TdfgCityMap.placesFor(cityId,catalogue,overrides);
      if(document.body.classList.contains('embed-mode')&&new URLSearchParams(location.search).has('only')){const keys=new Set((new URLSearchParams(location.search).get('only')||'').split(','));places=places.filter(place=>keys.has(place.key)||keys.has('paris-'+place.key));}
      const allCount = document.querySelector('.category-filters [data-category="all"] span');
      if (allCount) allCount.textContent = String(places.length);
      buildDistrictFilters();
      map = new google.maps.Map(mapElement, { center: { lat: cityConfig.center[1], lng: cityConfig.center[0] }, zoom: cityConfig.zoom, styles: neutralStyle, mapTypeControl: false, streetViewControl: false, fullscreenControl: !searchUI210, gestureHandling: 'greedy' });
      appMap = window.TdfgAppMap?.install({
        state: () => ({ places:visiblePlaces, selectedKey, district:activeDistrict, category:activeCategory, nearby:nearMeActive }),
        selectPlace, clearSelection,
        searchPlaces: value=>{activeSearch=value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();render();},
        chooseDistrict: value => [...document.querySelectorAll('[data-district]')].find(button=>button.dataset.district===value)?.click(),
        chooseCategory: value => document.querySelector(`.category-filters [data-category="${value}"]`).click(),
        resetFilters: () => {
          activeDistrict = activeCategory = activeIntent = 'all'; activeSearch=''; nearMeActive = false;
          nearPanel.classList.remove('active');
          if (walkingCircle) walkingCircle.setMap(null);
          // Keep an in-city location visible when filters are cleared.
          document.querySelectorAll('[data-district],.category-filters [data-category]').forEach(button => {
            const active = (button.dataset.district || button.dataset.category) === 'all';
            button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
          });
          render({ fitAll:true });
        }
      });
      if(edition20&&activeCityBoundary20){
        const attribution=document.createElement('a');attribution.href='https://www.openstreetmap.org/copyright';attribution.textContent='Boundary © OpenStreetMap contributors';attribution.target='_blank';attribution.rel='noopener';attribution.style.cssText='font-size:9px;color:#6d6256;background:#faf7f1d9;padding:2px 5px;';map.controls[google.maps.ControlPosition.BOTTOM_LEFT].push(attribution);
        fullCityBounds20=new google.maps.LatLngBounds();
        polygonPaths(activeCityBoundary20).forEach(ring=>{const path=ring.map(([lng,lat])=>({lat,lng}));path.forEach(point=>fullCityBounds20.extend(point));cityShapes.push(new google.maps.Polyline({map,path,strokeOpacity:0,icons:[{icon:{path:google.maps.SymbolPath.CIRCLE,fillColor:'#8A5A2B',fillOpacity:1,strokeOpacity:0,scale:1.2},offset:'0',repeat:'8px'}],clickable:false}));});
        // Hamburg includes the distant island Neuwerk; fit the mainland while retaining the complete official outline.
        if(cityId==='hamburg'){fullCityBounds20=new google.maps.LatLngBounds();polygonPaths(activeCityBoundary20).forEach(ring=>ring.forEach(([lng,lat])=>{if(lng>9)fullCityBounds20.extend({lat,lng});}));}
        new google.maps.Marker({map,position:{lat:cityConfig.center[1],lng:cityConfig.center[0]},icon:{path:google.maps.SymbolPath.CIRCLE,scale:0},label:{text:cityLabel.toUpperCase(),color:'#8A5A2B',fontSize:'11px',fontWeight:'400'},clickable:false,zIndex:0});
        cityBoundary=activeCityBoundary20;
      }
      if(isParis){if(!edition20)parisBounds = await drawBoundary('paris-boundary.geojson');
      landmarks.forEach(landmark => new LandmarkMarker(landmark).setMap(map));}
      map.addListener('click', clearSelection);
      map.addListener('zoom_changed',()=>markers.forEach(marker=>marker.draw()));
      if(densityMap239)map.addListener('idle',refreshMarkers239);
      render({ fitAll: true });
      const showLocation=(coordinates,center=false)=>{
        if(!((isParis||edition20)?window.TdfgMapLocation?.withinCity(coordinates,cityBoundary):window.TdfgCityMap.withinCity(coordinates,cityId))){
          if(userMarker)userMarker.setMap(null);userLocation=null;nearMeActive=false;
          if(center)showStatus(t('You are outside {city}. Explore its places here.',{city:cityLabel}));
          return;
        }
        userLocation=coordinates;
        if(userMarker)userMarker.setMap(null);
        userMarker=new google.maps.Marker({map,position:{lat:coordinates[1],lng:coordinates[0]},title:t('Your location'),zIndex:10000,icon:{path:google.maps.SymbolPath.CIRCLE,scale:7,fillColor:'#2684ff',fillOpacity:1,strokeColor:'#ffffff',strokeWeight:3}});
        if(center){map.panTo({lat:coordinates[1],lng:coordinates[0]});map.setZoom(Math.max(14,map.getZoom()||14));}
      };
      const activateNearbyLegacy=()=>navigator.geolocation.getCurrentPosition(position=>{
        userLocation=[position.coords.longitude,position.coords.latitude];nearMeActive=true;
        if(userMarker)userMarker.setMap(null);if(walkingCircle)walkingCircle.setMap(null);
        userMarker=new google.maps.Marker({map,position:{lat:userLocation[1],lng:userLocation[0]},title:'You are here',icon:{path:google.maps.SymbolPath.CIRCLE,scale:7,fillColor:'#a76344',fillOpacity:1,strokeColor:'#fff',strokeWeight:3}});
        walkingCircle=new google.maps.Circle({map,center:{lat:userLocation[1],lng:userLocation[0]},radius:1200,clickable:false,fillColor:'#a76344',fillOpacity:.06,strokeColor:'#a76344',strokeOpacity:.45,strokeWeight:1});
        nearPanel.classList.add('active');render();showStatus(appMap ? `${visiblePlaces.length} places within 1.2 km.` : 'Showing Flōq places within about a 15-minute walk.');
      },()=>showStatus(appMap ? 'Location unavailable. You can still choose an area above.' : 'Share your location to see thoughtful places within a 15-minute walk.'),{enableHighAccuracy:true,timeout:10000});
      const activateNearby=()=>{
        if(!appMap){activateNearbyLegacy();return;}
        if(nativeLocation){const message={type:'tdfg:request-location'};if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(message));else window.parent.postMessage(message,'*');return;}
        if(!navigator.geolocation){showStatus('Location unavailable. You can still choose an area above.');return;}
        navigator.geolocation.getCurrentPosition(position=>showLocation([position.coords.longitude,position.coords.latitude],true),()=>showStatus('Location unavailable. You can still choose an area above.'),{enableHighAccuracy:false,timeout:10000,maximumAge:60000});
      };
      window.addEventListener('message',event=>{
        if(event.source!==window.parent&&!window.ReactNativeWebView)return;
        let data=event.data;try{if(typeof data==='string')data=JSON.parse(data);}catch{return;}
        if(data?.type==='tdfg:filters210'&&searchUI210){
          if(!window.ReactNativeWebView&&!(event.source===window.parent&&(/^https:\/\/thedogfriendlyguide\.com$/.test(event.origin)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(event.origin))))return;
          if(data.city!==cityId||!Array.isArray(data.keys)||data.keys.length>5000||!data.keys.every(key=>typeof key==='string'&&key.length<200))return;
          filterKeys210=new Set(data.keys);activeDistrict=activeCategory=activeIntent='all';activeSearch='';nearMeActive=false;render();return;
        }
        if(data?.type==='tdfg:map-active'){if(data.active)requestAnimationFrame(()=>google.maps.event.trigger(map,'resize'));return;}
        if(data?.type==='tdfg:location'){
          if(data.error){if(userMarker)userMarker.setMap(null);userLocation=null;showStatus('Location unavailable. You can still choose an area above.');return;}
          showLocation(data.coordinates,!!data.center);
        }
      });
      // Preview images never delay Google Maps or its ready signal.
      void previewPromise.then(previews=>{photoPreviews=previews;places.forEach(place=>{const preview=previews[place.key];if(!preview)return;const cover=place.key==='foret-foret'?(place.images.find(uri=>uri.includes('foret-foret-dog-space'))||place.images[0]):place.images[0];if(preview.source!==new URL(cover,location.href).href)return;place.preview=preview.preview;const card=[...rail.querySelectorAll('.map-card')].find(v=>v.dataset.key===place.key),img=card?.querySelector('img');if(img)img.src=preview.preview;});});
      if(pendingLocation)showLocation(pendingLocation);
      const ready={type:'tdfg:map-ready'};
      if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(ready));else window.parent.postMessage(ready,'*');
      nearPanel.querySelector('.near-now__toggle').addEventListener('click',()=>{if(!nearMeActive)activateNearby();else{nearMeActive=false;activeIntent='all';nearPanel.classList.remove('active');nearPanel.querySelectorAll('[data-intent]').forEach(item=>item.classList.toggle('active',item.dataset.intent==='all'));if(walkingCircle)walkingCircle.setMap(null);if(userMarker)userMarker.setMap(null);render({fitAll:true})}});
      nearPanel.querySelectorAll('[data-intent]').forEach(button=>button.addEventListener('click',()=>{activeIntent=button.dataset.intent;nearPanel.querySelectorAll('[data-intent]').forEach(item=>item.classList.toggle('active',item===button));if(!nearMeActive){activateNearby();return}render();showStatus(visiblePlaces.length?`${visiblePlaces.length} nearby ${activeIntent==='all'?'places':activeIntent==='walk'?'ideas for your walk':activeIntent+' options'} found.`:'No exact matches nearby. Try another intention.')}));
      document.querySelectorAll('.category-filters button').forEach(button => button.addEventListener('click', () => { activeCategory = button.dataset.category; document.querySelectorAll('.category-filters button').forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', item === button ? 'true' : 'false'); }); render(); }));
      document.querySelector('.locate-button').addEventListener('click', activateNearby);
      document.getElementById('invite-map').addEventListener('click', inviteFriend);
      document.getElementById('share-map').addEventListener('click', copyMapLink);
    } catch (error) { reportFailure(); console.error('Guide city map failed', error); setup.hidden = false; setup.querySelector('span').textContent = 'The Google Maps preview could not load. Check the API key and its domain restrictions.'; }
  };
  initialise();
})();
