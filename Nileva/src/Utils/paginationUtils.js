/*
|--------------------------------------------------------------------------
| Get Total Pages
|--------------------------------------------------------------------------
*/

export const getTotalPages = (

    totalItems,

    itemsPerPage

) => {

    if (itemsPerPage <= 0) {

        return 0;

    }

    return Math.ceil(totalItems / itemsPerPage);

};

/*
|--------------------------------------------------------------------------
| Paginate Data
|--------------------------------------------------------------------------
*/

export const paginate = (

    data = [],

    currentPage = 1,

    itemsPerPage = 10

) => {

    const totalItems = data.length;

    const totalPages = getTotalPages(

        totalItems,

        itemsPerPage

    );

    const startIndex =

        (currentPage - 1) *

        itemsPerPage;

    const endIndex =

        startIndex +

        itemsPerPage;

    return {

        data: data.slice(

            startIndex,

            endIndex

        ),

        currentPage,

        itemsPerPage,

        totalItems,

        totalPages,

        startIndex,

        endIndex

    };

};

/*
|--------------------------------------------------------------------------
| Next Page
|--------------------------------------------------------------------------
*/

export const nextPage = (

    currentPage,

    totalPages

) =>

    Math.min(

        currentPage + 1,

        totalPages

    );

/*
|--------------------------------------------------------------------------
| Previous Page
|--------------------------------------------------------------------------
*/

export const previousPage = (

    currentPage

) =>

    Math.max(

        currentPage - 1,

        1

    );

/*
|--------------------------------------------------------------------------
| First Page
|--------------------------------------------------------------------------
*/

export const firstPage = () => 1;

/*
|--------------------------------------------------------------------------
| Last Page
|--------------------------------------------------------------------------
*/

export const lastPage = (

    totalPages

) => totalPages;

/*
|--------------------------------------------------------------------------
| Has Next Page
|--------------------------------------------------------------------------
*/

export const hasNextPage = (

    currentPage,

    totalPages

) =>

    currentPage < totalPages;

/*
|--------------------------------------------------------------------------
| Has Previous Page
|--------------------------------------------------------------------------
*/

export const hasPreviousPage = (

    currentPage

) =>

    currentPage > 1;

/*
|--------------------------------------------------------------------------
| Visible Page Numbers
|--------------------------------------------------------------------------
*/

export const getVisiblePages = (

    currentPage,

    totalPages,

    maxVisible = 5

) => {

    const pages = [];

    let start = Math.max(

        1,

        currentPage -

        Math.floor(maxVisible / 2)

    );

    let end = Math.min(

        totalPages,

        start +

        maxVisible -

        1

    );

    if (

        end - start + 1 <

        maxVisible

    ) {

        start = Math.max(

            1,

            end -

            maxVisible +

            1

        );

    }

    for (

        let i = start;

        i <= end;

        i++

    ) {

        pages.push(i);

    }

    return pages;

};