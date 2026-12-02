import { instance } from '../../shared/api/axiosInstance';
import { getDoctors } from '../../shared/services/catalogService';

// El listado paginado lo usan otras funcionalidades: vive en shared/services.
export { getSpecialties } from '../../shared/services/catalogService';

// Cantidad de médicos con esa especialidad. El backend no la informa en la
// especialidad, así que se pide una página de 1 médico filtrada y se usa el total.
async function countSpecialtyDoctors(specialtyId) {
  const result = await getDoctors({ pageIndex: 1, pageSize: 1, specialtyId });

  return result.total;
}

const BASE = 'api/specialties';

async function createSpecialty({ name, description }) {
  const response = await instance.post(BASE, { name, description });

  return response.data;
}

async function deleteSpecialty(id) {
  await instance.delete(`${BASE}/${id}`);
}

export { createSpecialty, deleteSpecialty, countSpecialtyDoctors };
