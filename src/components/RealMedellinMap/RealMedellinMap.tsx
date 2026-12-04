"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Popup, useMap } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import { MEDELLIN_CENTER } from '@/data/medellinZones';
import styles from './RealMedellinMap.module.css';
import { useI18n } from '@/contexts/LangContext';
import 'leaflet/dist/leaflet.css';

export interface ZoneData {
    id: string;
    name: string;
    type: 'comuna' | 'municipio';
    status: 'available' | 'occupied';
    coordinates: [number, number][][];
    metadata?: {
        occupiedDate?: string;
        notes?: string;
    };
}

// Component to fit bounds
function FitBounds() {
    const map = useMap();

    useEffect(() => {
        map.setView(MEDELLIN_CENTER, 12);
    }, [map]);

    return null;
}

export default function RealMedellinMap() {
    const { t } = useI18n();
    const [zones, setZones] = useState<ZoneData[]>([]);
    const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setIsMounted(true);
        // Detect mobile for performance optimizations
        setIsMobile(window.innerWidth < 768);

        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Fetch zones from API
    useEffect(() => {
        const fetchZones = async () => {
            try {
                const response = await fetch('/api/zones');
                const data = await response.json();

                if (data.success) {
                    setZones(data.zones);
                }
            } catch (error) {
                console.error('Error loading zones:', error);
            } finally {
                setLoading(false);
            }
        };

        if (isMounted) {
            fetchZones();
        }
    }, [isMounted]);

    if (!isMounted || loading) {
        return (
            <div className={styles.mapPlaceholder}>
                <p>{loading ? t('Cargando zonas...', 'Loading areas...') : t('Cargando mapa interactivo...', 'Loading interactive map...')}</p>
            </div>
        );
    }

    const getZoneColor = (zone: ZoneData) => {
        return zone.status === 'available' ? '#1f9d63' : '#d64545';
    };

    const getZoneFillColor = (zone: ZoneData) => {
        return zone.status === 'available'
            ? 'rgba(31, 157, 99, 0.3)'
            : 'rgba(214, 69, 69, 0.3)';
    };

    const handleReserve = (zone: ZoneData) => {
        if (zone.status === 'available') {
            // Antes era solo un aviso (alert) que no llevaba a ningún lado.
            // Ahora abre WhatsApp con la zona ya escrita, para que la reserva llegue a alguien.
            const text = t(
                `¡Hola Turbo Brand! Quiero reservar la zona ${zone.name} para Tu Local Digital.`,
                `Hi Turbo Brand! I would like to reserve the ${zone.name} area for Tu Local Digital.`,
            );
            window.open(`https://wa.me/573007543238?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <div className={styles.mapWrapper}>
            <MapContainer
                center={MEDELLIN_CENTER}
                zoom={isMobile ? 11 : 12}
                className={styles.leafletMap}
                scrollWheelZoom={!isMobile}
                zoomControl={true}
                preferCanvas={true}
                attributionControl={false}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    maxZoom={18}
                    minZoom={isMobile ? 10 : 9}
                />
                <FitBounds />

                {zones.map((zone) => (
                    <Polygon
                        key={zone.id}
                        positions={zone.coordinates as LatLngExpression[][]}
                        pathOptions={{
                            color: getZoneColor(zone),
                            fillColor: getZoneFillColor(zone),
                            fillOpacity: 0.4,
                            weight: zone.status === 'occupied' ? 3 : 2,
                            opacity: 0.8
                        }}
                        eventHandlers={{
                            mouseover: (e) => {
                                const layer = e.target;
                                layer.setStyle({
                                    fillOpacity: 0.7,
                                    weight: 3
                                });
                                setSelectedZone(zone);
                            },
                            mouseout: (e) => {
                                const layer = e.target;
                                layer.setStyle({
                                    fillOpacity: 0.4,
                                    weight: 2
                                });
                            },
                            click: () => {
                                setSelectedZone(zone);
                            }
                        }}
                    >
                        <Popup className={styles.customPopup}>
                            <div className={styles.popupContent}>
                                <h3>{zone.name}</h3>
                                <div className={styles.zoneType}>
                                    {zone.type === 'comuna' ? t('Comuna', 'District (comuna)') : t('Municipio', 'Municipality')}
                                </div>

                                {zone.status === 'available' ? (
                                    <div className={styles.available}>
                                        <div className={styles.statusBadge}>
                                            <strong>{t('DISPONIBLE', 'AVAILABLE')}</strong>
                                        </div>
                                        <p className={styles.statusText}>
                                            {t(
                                                'Esta zona está disponible para tu negocio. ¡Sé el primero en tu rubro aquí!',
                                                'This area is available for your business. Be the first in your category here.',
                                            )}
                                        </p>
                                        <button
                                            className={styles.reserveBtn}
                                            onClick={() => handleReserve(zone)}
                                        >
                                            {t('Reservar Esta Zona', 'Reserve This Area')}
                                        </button>
                                    </div>
                                ) : (
                                    <div className={styles.occupied}>
                                        <div className={styles.statusBadge}>
                                            <strong>{t('OCUPADA', 'TAKEN')}</strong>
                                        </div>
                                        <p className={styles.statusText}>
                                            {t(
                                                'Esta zona ya tiene un negocio activo. Explora otras zonas disponibles.',
                                                'This area already has an active business. Explore other available areas.',
                                            )}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Popup>
                    </Polygon>
                ))}
            </MapContainer>

            {/* Info Panel */}
            <div className={styles.infoPanel}>
                <div className={styles.stats}>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>
                            {zones.filter(z => z.status === 'available').length}
                        </span>
                        <span className={styles.statLabel}>{t('Zonas Disponibles', 'Available Areas')}</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>
                            {zones.filter(z => z.status === 'occupied').length}
                        </span>
                        <span className={styles.statLabel}>{t('Zonas Ocupadas', 'Taken Areas')}</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>{zones.length}</span>
                        <span className={styles.statLabel}>{t('Total Zonas', 'Total Areas')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
