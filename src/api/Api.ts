/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface PublishDevelopmentStageDto {
  /** @example "Описание этапа" */
  stageDescription: string;
  /** @example 1500 */
  costPerHour: number;
  /** @example 3 */
  maxTeamSize: number;
}

export type LikeDto = object;

export interface RegisterDto {
  /**
   * Логин пользователя
   * @example "avekefir"
   */
  username: string;
  /**
   * Пароль
   * @example "secret123"
   */
  password: string;
  /**
   * ФИО
   * @example "Филатов Илья Вячеславович"
   */
  fullName: string;
}

export interface LoginDto {
  /** @example "avekefir" */
  username: string;
  /** @example "secret123" */
  password: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Lab 4 API — Расчёт стоимости разработки ПО
 * @version 1.0
 * @contact
 *
 * API с сессионной аутентификацией.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerGetAll
     * @summary Список опубликованных услуг с фильтром (доступно всем)
     * @request GET:/api/development_stages
     * @secure
     */
    developmentStagesApiControllerGetAll: (
      query?: {
        /** Поиск по названию */
        search?: string;
        /** Максимальная стоимость часа */
        maxCostPerHour?: number;
        /** Минимальный размер команды */
        minTeamSize?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerCreate
     * @summary Создание услуги (только авторизованные)
     * @request POST:/api/development_stages
     * @secure
     */
    developmentStagesApiControllerCreate: (
      data: {
        stageName?: string;
        stageDescription?: string;
        costPerHour?: number;
        maxTeamSize?: number;
        /** @format binary */
        image?: File;
        /** @format binary */
        video?: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerGetDraft
     * @summary Получить черновик текущего пользователя
     * @request GET:/api/development_stages/draft
     * @secure
     */
    developmentStagesApiControllerGetDraft: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/development_stages/draft`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerGetFeedFirst
     * @summary Лента (первая карточка)
     * @request GET:/api/development_stages/feed
     * @secure
     */
    developmentStagesApiControllerGetFeedFirst: (
      query: {
        id: string;
        next: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages/feed`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerPublish
     * @summary Публикация услуги
     * @request PUT:/api/development_stages/{id}/publish
     * @secure
     */
    developmentStagesApiControllerPublish: (
      id: number,
      data: PublishDevelopmentStageDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages/${id}/publish`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerRemove
     * @summary Удаление услуги (только свои)
     * @request DELETE:/api/development_stages/{id}
     * @secure
     */
    developmentStagesApiControllerRemove: (
      id: number,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги (Development Stages)
     * @name DevelopmentStagesApiControllerLike
     * @summary Поставить/убрать лайк (value: 0 или 1)
     * @request POST:/api/development_stages/{id}/like
     * @secure
     */
    developmentStagesApiControllerLike: (
      id: number,
      data: LikeDto,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/api/development_stages/${id}/like`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Аутентификация (Auth)
     * @name AuthControllerRegister
     * @summary Регистрация нового пользователя
     * @request POST:/api/auth/register
     */
    authControllerRegister: (data: RegisterDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/auth/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Аутентификация (Auth)
     * @name AuthControllerLogin
     * @summary Вход в систему (устанавливает куку sessionId)
     * @request POST:/api/auth/login
     */
    authControllerLogin: (data: LoginDto, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/auth/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Аутентификация (Auth)
     * @name AuthControllerLogout
     * @summary Выход из системы (удаляет куку и сессию)
     * @request POST:/api/auth/logout
     */
    authControllerLogout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/api/auth/logout`,
        method: "POST",
        ...params,
      }),
  };
}
