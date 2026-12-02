import { instance } from '../../shared/api/axiosInstance';

// El listado paginado lo usan otras funcionalidades: vive en shared/services.
export { getDoctors } from '../../shared/services/catalogService';

const BASE = 'api/doctors';

async function createDoctor({ name, licenseNumber, specialtyId }) {
  const response = await instance.post(BASE, {
    name,
    licenseNumber,
    specialtyId,
  });

  return response.data;
}

async function deleteDoctor(id) {
  await instance.delete(`${BASE}/${id}`);
}

async function countDoctorBookedAppointments(doctorId) {
  const response = await instance.get('api/appointments/search', {
    params: { doctorId, status: 'BOOKED', pageIndex: 1, pageSize: 1 },
  });

  return response.data.total;
}

export { createDoctor, deleteDoctor, countDoctorBookedAppointments };
