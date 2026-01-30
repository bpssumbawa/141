var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_peta_sls_2025152045204_sls_20251_1 = new ol.format.GeoJSON();
var features_peta_sls_2025152045204_sls_20251_1 = format_peta_sls_2025152045204_sls_20251_1.readFeatures(json_peta_sls_2025152045204_sls_20251_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_peta_sls_2025152045204_sls_20251_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_peta_sls_2025152045204_sls_20251_1.addFeatures(features_peta_sls_2025152045204_sls_20251_1);
var lyr_peta_sls_2025152045204_sls_20251_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_peta_sls_2025152045204_sls_20251_1, 
                style: style_peta_sls_2025152045204_sls_20251_1,
                popuplayertitle: 'peta_sls_202515204 — 5204_sls_2025-1',
                interactive: true,
                title: '<img src="styles/legend/peta_sls_2025152045204_sls_20251_1.png" /> peta_sls_202515204 — 5204_sls_2025-1'
            });
var format_titikdaripenduduk_2 = new ol.format.GeoJSON();
var features_titikdaripenduduk_2 = format_titikdaripenduduk_2.readFeatures(json_titikdaripenduduk_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titikdaripenduduk_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titikdaripenduduk_2.addFeatures(features_titikdaripenduduk_2);
var lyr_titikdaripenduduk_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titikdaripenduduk_2, 
                style: style_titikdaripenduduk_2,
                popuplayertitle: 'titikdaripenduduk',
                interactive: true,
                title: '<img src="styles/legend/titikdaripenduduk_2.png" /> titikdaripenduduk'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_peta_sls_2025152045204_sls_20251_1.setVisible(true);lyr_titikdaripenduduk_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_peta_sls_2025152045204_sls_20251_1,lyr_titikdaripenduduk_2];
lyr_peta_sls_2025152045204_sls_20251_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'iddesa': 'iddesa', 'subsls': 'subsls', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'rw_dki': 'rw_dki', 'tingkat': 'tingkat', 'nm_gedung': 'nm_gedung', 'posisi': 'posisi', 'layer': 'layer', 'path': 'path', 'print': 'print', 'Kegiatan': 'Kegiatan', });
lyr_titikdaripenduduk_2.set('fieldAliases', {'name': 'name', 'fid': 'fid', 'id': 'id', 'nobang': 'nobang', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'latitude': 'latitude', 'longitude': 'longitude', 'idbs': 'idbs', });
lyr_peta_sls_2025152045204_sls_20251_1.set('fieldImages', {'fid': 'Range', 'OBJECTID': 'Range', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'iddesa': 'TextEdit', 'subsls': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'rw_dki': 'TextEdit', 'tingkat': 'TextEdit', 'nm_gedung': 'TextEdit', 'posisi': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'print': 'Range', 'Kegiatan': 'TextEdit', });
lyr_titikdaripenduduk_2.set('fieldImages', {'name': 'TextEdit', 'fid': 'Range', 'id': 'Range', 'nobang': 'Range', 'idsls': 'TextEdit', 'kdkab': 'Range', 'kdkec': 'Range', 'kdsls': 'Range', 'kddesa': 'Range', 'kdprov': 'Range', 'idsubsls': 'TextEdit', 'kdsubsls': 'Range', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'idbs': 'TextEdit', });
lyr_peta_sls_2025152045204_sls_20251_1.set('fieldLabels', {'fid': 'header label - visible with data', 'OBJECTID': 'header label - visible with data', 'idsls': 'header label - visible with data', 'kdkab': 'header label - visible with data', 'kdkec': 'header label - visible with data', 'kdsls': 'header label - visible with data', 'nmkab': 'header label - visible with data', 'nmkec': 'header label - visible with data', 'nmsls': 'header label - visible with data', 'kddesa': 'header label - visible with data', 'kdprov': 'header label - visible with data', 'nmdesa': 'header label - visible with data', 'nmprov': 'header label - visible with data', 'iddesa': 'header label - visible with data', 'subsls': 'header label - visible with data', 'idsubsls': 'header label - visible with data', 'kdsubsls': 'header label - visible with data', 'rw_dki': 'header label - visible with data', 'tingkat': 'header label - visible with data', 'nm_gedung': 'header label - visible with data', 'posisi': 'header label - visible with data', 'layer': 'header label - visible with data', 'path': 'header label - visible with data', 'print': 'header label - visible with data', 'Kegiatan': 'header label - visible with data', });
lyr_titikdaripenduduk_2.set('fieldLabels', {'name': 'header label - visible with data', 'fid': 'header label - visible with data', 'id': 'header label - visible with data', 'nobang': 'header label - visible with data', 'idsls': 'header label - visible with data', 'kdkab': 'header label - visible with data', 'kdkec': 'header label - visible with data', 'kdsls': 'header label - visible with data', 'kddesa': 'header label - visible with data', 'kdprov': 'header label - visible with data', 'idsubsls': 'header label - visible with data', 'kdsubsls': 'header label - visible with data', 'latitude': 'header label - visible with data', 'longitude': 'header label - visible with data', 'idbs': 'header label - visible with data', });
lyr_titikdaripenduduk_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});