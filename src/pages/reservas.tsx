import { useState } from "react";
import {
    RiSearchLine,
    RiCalendarEventLine
} from "@remixicon/react";

const DUMMY_RESERVAS = [
    {
        codigo: "09114JK",
        tipo: "Tour",
        fechas: "05 Mar - 05 Mar",
        nombre: "DANA PAOLA ILLACONZA VASQUEZ",
        cant: 3,
        whatsapp: "51 918 559 989",
        grupo: "",
        pais: "Peru",
        idioma: "Español",
        noches: "-",
        saldo: "S/0.00",
        estado: "Pagado",
        asesor: "VICTOR MARTINEZ",
        comentarios: ""
    },
    {
        codigo: "87129IF",
        tipo: "Tour",
        fechas: "05 Mar - 05 Mar",
        nombre: "Juan Daniel Puentes Córdova",
        cant: 2,
        whatsapp: "51 951 760 129",
        grupo: "Compartido",
        pais: "Peru",
        idioma: "Español",
        noches: "-",
        saldo: "S/0.00",
        estado: "Pagado",
        asesor: "Yony",
        comentarios: ""
    },
    {
        codigo: "52818AU",
        tipo: "Tour",
        fechas: "05 Mar - 05 Mar",
        nombre: "MAYLEN CECILIA CABARCAS GOMEZ",
        cant: 2,
        whatsapp: "4915753889783",
        grupo: "",
        pais: "",
        idioma: "Español",
        noches: "-",
        saldo: "U$0.00",
        estado: "Pagado",
        asesor: "GISELA QUISPE",
        comentarios: ""
    },
    {
        codigo: "62272ZI",
        tipo: "Paquete",
        fechas: "05 Mar - 09 Mar",
        nombre: "AURA ETHEL ARRIOLA LEON",
        cant: 3,
        whatsapp: "5215536601519",
        grupo: "Compartido",
        pais: "Mexico",
        idioma: "Español",
        noches: "1",
        saldo: "U$551.00",
        estado: "Pagado",
        asesor: "...",
        comentarios: "SOLO INCLUYE LA NOCHE DE HOTEL EN MACHUPICCHU // INCLUYE GUIA PRIVADO PARA..."
    },
    {
        codigo: "63230YU",
        tipo: "Paquete",
        fechas: "05 Mar - 11 Mar",
        nombre: "JUANA MALINTZI CADENA SANCHEZ",
        cant: 2,
        whatsapp: "52 1 771 264 5541",
        grupo: "Compartido",
        pais: "Mexico",
        idioma: "Español",
        noches: "2",
        saldo: "U$0.00",
        estado: "Pagado",
        asesor: "Josue",
        comentarios: "- MACHUPICCHU SOLO REALIZARA UNA SOLA PERSONA JUANA MALINTZI CADENA SANCHEZ..."
    },
    {
        codigo: "50654VW",
        tipo: "Paquete",
        fechas: "05 Mar - 10 Mar",
        nombre: "SAUL CASTILLO ROMAN",
        cant: 1,
        whatsapp: "1 (809) 762-7625",
        grupo: "Compartido",
        pais: "Republica Dominicana",
        idioma: "Español",
        noches: "5",
        saldo: "U$286.00",
        estado: "Por cobrar",
        asesor: "Yajaira",
        comentarios: ""
    },
    {
        codigo: "85020FO",
        tipo: "Paquete",
        fechas: "05 Mar - 09 Mar",
        nombre: "CONSTANZA CAROLINA ELIZABETH GUZMAN VILLA",
        cant: 2,
        whatsapp: "56 974 62 2104",
        grupo: "Compartido",
        pais: "Chile",
        idioma: "Español",
        noches: "4",
        saldo: "U$395.00",
        estado: "Por cobrar",
        asesor: "Elizabeth",
        comentarios: "2 PAX ADULTOS"
    }
];

export function Reservas() {
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 12;

    const ALL_RESERVAS = [
        ...DUMMY_RESERVAS,
        ...DUMMY_RESERVAS.map(r => ({ ...r, codigo: r.codigo + '2' })),
        ...DUMMY_RESERVAS.map(r => ({ ...r, codigo: r.codigo + '3' })),
        ...DUMMY_RESERVAS.map(r => ({ ...r, codigo: r.codigo + '4' }))
    ];

    const totalPages = Math.ceil(ALL_RESERVAS.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentReservas = ALL_RESERVAS.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const nextPage = () => {
        if (currentPage < totalPages) setCurrentPage(p => p + 1);
    };

    const prevPage = () => {
        if (currentPage > 1) setCurrentPage(p => p - 1);
    };

    return (
        <div className="flex flex-col gap-6 h-full w-full">
            {/* Page Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">

                {/* Left Side: Page Title and Filters */}
                <div className="flex flex-col gap-4">
                    <h4 className="text-title-h5 font-semibold text-text-strong-950">
                        Reservas activas
                    </h4>

                    <div className="flex flex-col sm:flex-row items-end gap-3">
                        <div className="flex flex-col gap-1.5">
                            <div className="relative">
                                <RiCalendarEventLine className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-soft-400" />
                                <input
                                    type="text"
                                    placeholder="05 mar. 2026"
                                    defaultValue="05 mar. 2026"
                                    className="h-9 w-40 pl-9 pr-3 rounded-[10px] bg-bg-white-0 border border-stroke-soft-200 text-paragraph-sm text-text-strong-950 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-base focus:border-primary-base"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="relative">
                                <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-soft-400" />
                                <input
                                    type="text"
                                    placeholder="Buscar reserva..."
                                    className="h-9 w-64 pl-9 pr-3 rounded-[10px] bg-bg-white-0 border border-stroke-soft-200 text-paragraph-sm text-text-strong-950 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-base focus:border-primary-base"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Actions */}
                <div className="flex items-center gap-3">
                    <button className="h-9 px-4 inline-flex flex-shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-primary-base text-text-white-0 text-label-sm font-medium transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 ring-offset-bg-white-0 shadow-regular-xs">
                        Nueva Reserva
                    </button>
                </div>
            </div>

            {/* Table Section */}
            <div className="w-full overflow-x-auto rounded-2xl border border-stroke-soft-200 bg-bg-white-0 shadow-regular-sm transition-colors">
                <table className="w-full text-left border-collapse min-w-[1200px]">
                    <thead>
                        <tr className="border-b border-stroke-soft-200 bg-bg-weak-50">
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Codigo</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Tipo</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Fechas</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600">Nombre</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Cant</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Whatsapp</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Grupo</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Pais</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Idioma</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Noches</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Saldo</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Estado</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 whitespace-nowrap">Asesor</th>
                            <th className="py-3 px-4 text-label-xs font-medium text-text-sub-600 min-w-[200px]">Comentarios</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-stroke-soft-200">
                        {currentReservas.map((reserva, index) => (
                            <tr key={index} className="hover:bg-bg-weak-50 transition-colors group">
                                <td className="py-3 px-4 text-paragraph-sm text-text-strong-950 whitespace-nowrap">
                                    {reserva.codigo}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.tipo}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-strong-950 whitespace-nowrap">
                                    {reserva.fechas}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-strong-950 font-medium max-w-[200px] truncate" title={reserva.nombre}>
                                    {reserva.nombre}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.cant}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-success-base font-medium whitespace-nowrap">
                                    {reserva.whatsapp}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.grupo}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.pais}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.idioma}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 whitespace-nowrap">
                                    {reserva.noches}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-strong-950 whitespace-nowrap">
                                    {reserva.saldo}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${reserva.estado === 'Pagado' ? 'bg-success-lighter text-success-dark' :
                                        reserva.estado === 'Por cobrar' ? 'bg-warning-lighter text-warning-dark' :
                                            'bg-bg-soft-200 text-text-strong-950'
                                        }`}>
                                        {reserva.estado}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-strong-950 whitespace-nowrap">
                                    {reserva.asesor}
                                </td>
                                <td className="py-3 px-4 text-paragraph-sm text-text-sub-600 max-w-[200px] truncate" title={reserva.comentarios}>
                                    {reserva.comentarios}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {/* Pagination placeholder */}
                <div className="px-4 py-3 border-t border-stroke-soft-200 flex items-center justify-between bg-bg-white-0 rounded-b-2xl">
                    <div className="flex-1 flex justify-between sm:hidden">
                        <button onClick={prevPage} disabled={currentPage === 1} className="relative inline-flex items-center rounded-md border border-stroke-soft-200 bg-bg-white-0 px-4 py-2 text-sm font-medium text-text-strong-950 hover:bg-bg-soft-200 disabled:opacity-50 disabled:cursor-not-allowed">Anterior</button>
                        <button onClick={nextPage} disabled={currentPage === totalPages} className="relative ml-3 inline-flex items-center rounded-md border border-stroke-soft-200 bg-bg-white-0 px-4 py-2 text-sm font-medium text-text-strong-950 hover:bg-bg-soft-200 disabled:opacity-50 disabled:cursor-not-allowed">Siguiente</button>
                    </div>
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-end">
                        <nav className="isolate inline-flex rounded-md gap-2 items-center" aria-label="Pagination">
                            <button onClick={prevPage} disabled={currentPage === 1} className="relative inline-flex items-center rounded-[10px] px-3 py-1.5 text-label-sm font-medium text-text-strong-950 border border-stroke-soft-200 hover:bg-bg-soft-200 transition-colors shadow-regular-xs disabled:opacity-50 disabled:cursor-not-allowed">
                                Anterior
                            </button>
                            <span className="text-label-sm text-text-sub-600 px-2 font-medium pb-0.5">
                                {currentPage} de {totalPages}
                            </span>
                            <button onClick={nextPage} disabled={currentPage === totalPages} className="relative inline-flex items-center rounded-[10px] px-3 py-1.5 text-label-sm font-medium text-text-strong-950 border border-stroke-soft-200 hover:bg-bg-soft-200 transition-colors shadow-regular-xs disabled:opacity-50 disabled:cursor-not-allowed">
                                Siguiente
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}
