"use client";
import Maincontent from "@/app/maincontent";
import Breadcurm from "@/component/Breadcurm";
import MainLoader from "@/component/loaders/MainLoader";
import NoData from "@/component/nodata/NoData";
import Pagination from "@/component/Pagination";
import useZustand from "@/global/zustand/useZustand";
import useGetData from "@/lib/hooks/useGetData";
import { useState } from "react";
import { FaFilter } from "react-icons/fa6";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import ProductDetails from "./ProductDetails";
import { handelToggel } from "@/component/aipcalls/Submit";
import toast from "react-hot-toast";
import UpadteProductModel from "../UpadteProduct";
import useGetDataWithPage from "@/lib/hooks/useGetDataWithPage";

function ProductListPage() {
  const [filter, setFilter] = useState(false);
  const [categoryId, setCategoryId] = useState(0);
  // const [pageNumber, setPageNumber] = useState(1);
  const [SelectedItem, setSelectedItem] = useState(0);
  const [updateProductModal, setUpdateProductModal] = useState(false);
  const [productItem, setProductItem] = useState({});

  const { setProductData }: any = useZustand();

  const { data: categoryData }: any = useGetData({
    url: "control_panel/device-product/",
    payload: {
      page_size: 100,
      page_number: 1,
    },
  });

  const {
    data: productListData,
    setData,
    tableLoader,
    page_size,
    setPage_size,
    pageNumber,
    setPageNumber,
    setTableSearch,
    totalItems,
    totalPages,
    dataSize,
  }: any = useGetDataWithPage({
    url: "control_panel/device-product/",
    payload: {
      page_size: 24,
      product_category: categoryId,
    },
    refresh: categoryId,
  });

  const handleVisibilityToggle = async (id: number) => {
    const response = await handelToggel({
      id: String(id),
      url: "control_panel/device-product/",
      idKey: "product_id",
    });
    if (response?.st === true) {
      toast.success(`${response?.msg}`);
      setData((prevData: { data: { results: [] } }) => {
        // Make sure prevData.data.results exists before mapping
        if (!prevData?.data?.results) return prevData;

        return {
          ...prevData,
          data: {
            ...prevData.data,
            results: prevData.data.results.map(
              (item: { dp_id: number; is_deactive: boolean }) => {
                return Number(item.dp_id) === Number(id)
                  ? { ...item, is_deactive: !item.is_deactive }
                  : item;
              }
            ),
          },
        };
      });
    } else {
      toast.error(`${response?.msg}`);
    }
  };

  const handleEditClick = (item: any) => {
    setProductItem(item);
    setUpdateProductModal(true);
  };

  return (
    <>
      {updateProductModal && (
        <UpadteProductModel
          modal={updateProductModal}
          setModal={setUpdateProductModal}
          productData={productItem}
        />
      )}
      <Maincontent>
        <Breadcurm
          title="Product List"
          mainlink="Stock /"
          thirdlink="Product List"
          urlbtn="Add Product"
          url="/stock/productlist/addproduct"
        />
        <div className="border border-[--border] w-full bg-[--bg-white]  xl:hidden flex justify-between items-center">
          <div className="flex justify-between w-full px-2 py-2">
            <button
              type="button"
              className="button"
              onClick={() => {
                setFilter(!filter);
              }}
            >
              <FaFilter />
            </button>
            {filter && (
              <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
                <Categories
                  filter={filter}
                  setFilter={setFilter}
                  categoryData={categoryData}
                  setCategoryId={setCategoryId}
                  categoryId={categoryId}
                />
              </div>
            )}
          </div>
        </div>
        <div className="w-full h-full">
          <div className="grid grid-cols-12 h-full">
            <div className="col-span-full lg:col-span-4 xl:col-span-2 hidden xl:block">
              <div className="h-full">
                <Categories
                  categoryData={categoryData}
                  filter={filter}
                  setFilter={setFilter}
                  categoryId={categoryId}
                  setCategoryId={setCategoryId}
                />
              </div>
            </div>

            <div
              className={`col-span-full h-[calc(100%-97px)] xl:h-[calc(100%-55px)] border-e border-[--border]  overflow-hidden relative ${
                SelectedItem > 0 ? "xl:col-span-7" : "xl:col-span-10"
              } `}
            >
              {tableLoader ? (
                <MainLoader />
              ) : (
                <>
                  {" "}
                  <div className="w-full relative h-[calc(100%-45px)] overflow-auto horizontal-scroll">
                    <div className="border-e border-[--border] h-full  w-full p-3 relative">
                      {productListData?.length > 0 ? (
                        <div
                          className={`grid grid-cols-1   md:grid-cols-3 gap-x-4 ${
                            SelectedItem > 0
                              ? "lg:grid-cols-3"
                              : "lg:grid-cols-4"
                          } `}
                        >
                          <>
                            {productListData?.map(
                              (item: any, index: number) => (
                                <ProductCard
                                  key={index}
                                  brandName={item.name}
                                  modalName={item.model_name}
                                  price={item.price}
                                  productImage={item?.product_image_url}
                                  handleClick={() => {
                                    setSelectedItem(item?.dp_id);
                                    setProductData(item);
                                  }}
                                  isDeactive={item.is_deactive}
                                  handleVisibilityToggle={() => {
                                    handleVisibilityToggle(item?.dp_id);
                                  }}
                                  handleEditClick={() => {
                                    handleEditClick(item);
                                    setSelectedItem(0);
                                  }}
                                />
                              )
                            )}
                          </>
                        </div>
                      ) : (
                        <NoData />
                      )}
                    </div>
                  </div>
                  <Pagination
                    page_size={dataSize}
                    totalcount={totalItems}
                    totalPages={totalPages}
                    pageNumber={pageNumber}
                    setPageNumber={setPageNumber}
                  />
                </>
              )}
            </div>
            <div
              className={`col-span-full xl:col-span-3 h-[calc(100%-60px)] w-full overflow-auto horizontal-scroll ${
                SelectedItem > 0 ? "" : "hidden"
              }`}
            >
              <ProductDetails setSelectedItem={setSelectedItem} />
            </div>
          </div>
        </div>
      </Maincontent>
    </>
  );
}

export default ProductListPage;
{
  /* {/ {/ <div className={`col-span-full xl:col-span-3 h-[calc(100%-60px)] w-full overflow-auto horizontal-scroll `}> /} /} */
}
{
  /* <div className="px-3 py-2 border-b border-[--border] w-full flex justify-between">
              <button
                // ref={pagenumber}
                // onClick={handelPageSize}
                type="button"
                className="relative max-w-[180px] w-full px-3 py-[6px] border border-[--border] rounded-[4px]"
                onClick={() => {
                  setStock(!stock);
                }}
              >
                <div className="flex justify-between items-center ">
                  <p className="font-medium text-font14 me-[6px] text-[--text-color] ">
                    In stock
                  </p>

                  {stock ? (
                    <RiArrowUpSFill
                      stroke="white"
                      className="size-5 text-[--green]"
                    />
                  ) : (
                    <IoMdArrowDropdown
                      stroke="white"
                      className="size-5 text-[--green]"
                    />
                  )}
                </div>
              </button>
            </div> */
}
{
  /* {/ <div className={`col-span-full lg:col-span-12 xl:col-span-7 h-[calc(100%-110px)] xl:h-[calc(100%-60px)] w-full overflow-auto horizontal-scroll `}> / /} */
}
{
  /* <button
            type="button"
            className="button"
            onClick={() => {
              setDetails(!details);
            }}
          >
            Product Details
          </button>
          {details && (
            <div className=" overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-[3] justify-start items-center w-full md:inset-0 h-[calc(100%-0rem)] max-h-full flex bg-black/50 transition-opacity duration-700">
              <ProductDetails details={details} setDetails={setDetails} />
            </div>
          )} */
}
