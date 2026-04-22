import { handelToggel } from "../aipcalls/Submit";

export const ClickToggel = async ({ id, isdeactive, url, key }: any) => {
  const toggelValue = await handelToggel({
    id: id,
    isdeactive: !isdeactive,
    url: url,
    idKey: key,
  });

  return toggelValue;
};
