import {
  Map,
  Globe,
  MapPin,
  Building2,
  RotateCcw,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  type LoaderFunctionArgs,
  useLoaderData,
  useSearchParams,
} from "react-router-dom";
import { useMemo } from "react";
import type { Province, Regency, District } from "../types/region";

interface LoaderData {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
  province: string;
  regency: string;
  district: string;
}

export async function regionLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);

  const province = url.searchParams.get("province") ?? "";
  const regency = url.searchParams.get("regency") ?? "";
  const district = url.searchParams.get("district") ?? "";

  const [provRes, regRes, distRes] = await Promise.all([
    fetch("/data/provinces.json"),
    fetch("/data/regencies.json"),
    fetch("/data/districts.json"),
  ]);

  const provinces = await provRes.json();
  const regencies = await regRes.json();
  const districts = await distRes.json();

  return {
    provinces,
    regencies,
    districts,
    province,
    regency,
    district,
  };
}

export default function FilterRegion() {
  const data = useLoaderData() as LoaderData;
  const [searchParams, setSearchParams] = useSearchParams();

  const filteredRegencies = useMemo(() => {
    if (!data.province) return [];
    return data.regencies.filter(
      (r) => String(r.province_id) === data.province,
    );
  }, [data]);

  const filteredDistricts = useMemo(() => {
    if (!data.regency) return [];
    return data.districts.filter((d) => String(d.regency_id) === data.regency);
  }, [data]);

  const provinceName = data.provinces.find(
    (p) => String(p.id) === data.province,
  )?.name;

  const regencyName = data.regencies.find(
    (r) => String(r.id) === data.regency,
  )?.name;

  const districtName = data.districts.find(
    (d) => String(d.id) === data.district,
  )?.name;

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) params.set(key, value);
    else params.delete(key);

    if (key === "province") {
      params.delete("regency");
      params.delete("district");
    }

    if (key === "regency") {
      params.delete("district");
    }

    setSearchParams(params);
  }

  function reset() {
    setSearchParams({});
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <aside className="relative w-80 bg-white border-r border-gray-100 p-6 shadow-sm">
        <h2 className="font-bold mb-12 text-lg tracking-wide text-black flex items-center gap-2">
          <Globe size={20} className="text-indigo-600" />
          Frontend Assessment
        </h2>

        <div className="space-y-5">
          <label className="text-xs font-semibold tracking-wide text-gray-400 flex items-center gap-2">
            FILTER WILAYAH
          </label>

          <div>
            <label className="text-xs text-black font-semibold flex items-center gap-2">
              PROVINSI
            </label>

            <div className="relative mt-1">
              <Map
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />

              <select
                name="province"
                value={data.province}
                onChange={(e) => updateParam("province", e.target.value)}
                className="w-full border border-gray-500 rounded-xl py-2 pl-10 pr-9 bg-white shadow-sm
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
        transition appearance-none"
              >
                <option value="">Pilih Provinsi</option>
                {data.provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-black font-semibold flex items-center gap-2">
              KOTA/KABUPATEN
            </label>

            <div className="relative mt-1">
              <Building2
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />

              <select
                name="regency"
                value={data.regency}
                disabled={!data.province}
                onChange={(e) => updateParam("regency", e.target.value)}
                className="w-full border border-gray-500 rounded-xl py-2 pl-10 pr-9 bg-white shadow-sm
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
        transition appearance-none disabled:bg-gray-50 disabled:text-gray-600"
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {filteredRegencies.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-black font-semibold flex items-center gap-2">
              KECAMATAN
            </label>

            <div className="relative mt-1">
              <MapPin
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />

              <select
                name="district"
                value={data.district}
                disabled={!data.regency}
                onChange={(e) => updateParam("district", e.target.value)}
                className="w-full border border-gray-500 rounded-xl py-2 pl-10 pr-9 bg-white shadow-sm
        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
        transition appearance-none disabled:bg-gray-50 disabled:text-gray-600"
              >
                <option value="">Pilih Kecamatan</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
              />
            </div>
          </div>
        </div>
        <div className="mt-12">
          <button
            onClick={reset}
            className="
    w-full mt-3 py-2.5 rounded-xl
    border border-gray-200 bg-white
    flex items-center justify-center gap-2
    text-gray-700 font-medium
    shadow-sm
    hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600
    active:scale-[0.98]
    transition-all duration-200
  "
          >
            <RotateCcw size={16} className="opacity-70" />
            RESET
          </button>
        </div>

        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="text-[11px] text-gray-400 tracking-wide opacity-80">
            Built with React • by{" "}
            <span className="text-gray-500 font-medium">Fikri Firmansyah</span>
          </p>
        </div>
      </aside>

      <main className="flex-1">
        <div className="bg-white px-8 py-2 border-b border-gray-200">
          <nav className="breadcrumb flex items-center text-sm font-semibold text-gray-600 p-4 gap-2">
            <span className="text-gray-600 font-semibold">Indonesia</span>

            {provinceName && (
              <>
                <ChevronRight size={16} />
                <span>{provinceName}</span>
              </>
            )}

            {regencyName && (
              <>
                <ChevronRight size={16} />
                <span>{regencyName}</span>
              </>
            )}

            {districtName && (
              <>
                <ChevronRight size={16} />
                <span className="text-blue-600">{districtName}</span>
              </>
            )}
          </nav>
        </div>
        <div className="px-12 py-6 mt-12">
          <div className="text-center space-y-10">
            <div>
              <p className="text-xs font-semibold text-blue-600 mb-2">
                PROVINSI
              </p>

              <h1 className="text-5xl font-bold text-black">
                {provinceName ?? "-"}
              </h1>
            </div>

            {provinceName && (
              <ChevronDown size={28} className="mx-auto text-blue-300" />
            )}

            <div>
              <p className="text-xs font-semibold text-blue-600 mb-2">
                KOTA / KABUPATEN
              </p>

              <h1 className="text-4xl font-bold text-black">
                {regencyName ?? "-"}
              </h1>
            </div>

            {regencyName && (
              <ChevronDown size={24} className="mx-auto text-blue-300" />
            )}

            <div>
              <p className="text-xs font-semibold text-blue-600 mb-2">
                KECAMATAN
              </p>

              <h1 className="text-3xl font-bold text-black">
                {districtName ?? "-"}
              </h1>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
