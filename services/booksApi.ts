import { axiosInstance } from "@/lib/api"

const fetchBookBySubject = async (subject: string, page:number = 1) => {
  const limit = 10;
  const offset = (page - 1) * limit;
  const res = await axiosInstance.get(`/subjects/${subject}.json?limit=${limit}&offset=${offset}`);
  return {
    data:res.data?.works,
    total:res.data?.work_count
  }
};

const fetchBooksByQuery = async (query: string, page = 1) => {
  const res = await axiosInstance.get('/search.json', {
    params: {
      q: query,
      page: page
    }
  });
  return {
    data: res.data?.docs,
    total: res.data?.numFound
  }
};


export {
    fetchBookBySubject,
    fetchBooksByQuery
}