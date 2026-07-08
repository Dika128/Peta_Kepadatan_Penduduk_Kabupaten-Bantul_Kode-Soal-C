var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KABUPATENBANTUL_1 = new ol.format.GeoJSON();
var features_KABUPATENBANTUL_1 = format_KABUPATENBANTUL_1.readFeatures(json_KABUPATENBANTUL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KABUPATENBANTUL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KABUPATENBANTUL_1.addFeatures(features_KABUPATENBANTUL_1);
var lyr_KABUPATENBANTUL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KABUPATENBANTUL_1, 
                style: style_KABUPATENBANTUL_1,
                popuplayertitle: 'KABUPATEN BANTUL',
                interactive: true,
    title: 'KABUPATEN BANTUL<br />\
    <img src="styles/legend/KABUPATENBANTUL_1_0.png" /> 31,19 - 31,66 Penduduk<br />\
    <img src="styles/legend/KABUPATENBANTUL_1_1.png" /> 31,66 - 41,94 Penduduk<br />\
    <img src="styles/legend/KABUPATENBANTUL_1_2.png" /> 41,94 - 56,34 Penduduk<br />\
    <img src="styles/legend/KABUPATENBANTUL_1_3.png" /> 56,34 - 65,94 Penduduk<br />\
    <img src="styles/legend/KABUPATENBANTUL_1_4.png" /> 65,94 - 127,59 Penduduk<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_KABUPATENBANTUL_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_KABUPATENBANTUL_1];
lyr_KABUPATENBANTUL_1.set('fieldAliases', {'WADMKC': 'Kecamatan', 'JOIN_0-4 t': 'JOIN_0-4 t', 'JOIN_5-9 t': 'JOIN_5-9 t', 'JOIN_10-14': 'JOIN_10-14', 'JOIN_15-19': 'JOIN_15-19', 'JOIN_20-24': 'JOIN_20-24', 'JOIN_25-29': 'JOIN_25-29', 'JOIN_30-34': 'JOIN_30-34', 'JOIN_35-39': 'JOIN_35-39', 'JOIN_40-44': 'JOIN_40-44', 'JOIN_45-49': 'JOIN_45-49', 'JOIN_50-54': 'JOIN_50-54', 'JOIN_55-59': 'JOIN_55-59', 'JOIN_60-64': 'JOIN_60-64', 'JOIN_65-69': 'JOIN_65-69', 'JOIN_70-75': 'JOIN_70-75', 'JOIN_75+ t': 'JOIN_75+ t', 'JOIN_Jumla': 'Jumlah Penduduk', });
lyr_KABUPATENBANTUL_1.set('fieldImages', {'WADMKC': 'TextEdit', 'JOIN_0-4 t': 'Hidden', 'JOIN_5-9 t': 'Hidden', 'JOIN_10-14': 'Hidden', 'JOIN_15-19': 'Hidden', 'JOIN_20-24': 'Hidden', 'JOIN_25-29': 'Hidden', 'JOIN_30-34': 'Hidden', 'JOIN_35-39': 'Hidden', 'JOIN_40-44': 'Hidden', 'JOIN_45-49': 'Hidden', 'JOIN_50-54': 'Hidden', 'JOIN_55-59': 'Hidden', 'JOIN_60-64': 'Hidden', 'JOIN_65-69': 'Hidden', 'JOIN_70-75': 'Hidden', 'JOIN_75+ t': 'Hidden', 'JOIN_Jumla': 'TextEdit', });
lyr_KABUPATENBANTUL_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'JOIN_Jumla': 'header label - always visible', });
lyr_KABUPATENBANTUL_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});